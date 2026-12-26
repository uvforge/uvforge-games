#!/usr/bin/env bash
# Inside an Android emulator: install, switch the network off, start, play a move against the computer, check nothing crashed.
set -u
( while sleep 5; do echo "host $(free -m | awk '/Mem/{print "used "$3" free "$7}') emulator $(ps -eo rss,comm | awk '/qemu/{s+=$1} END{print int(s/1024)}')"; done ) & HOSTLOG=$!; trap 'kill $HOSTLOG' EXIT   # the test machine is small, so show its memory
PKG=${2:-com.mychess3d.app}; FAIL=0; mkdir -p smoke
adb install -r "$1" || { echo "FAIL: install"; exit 1; }
adb shell cmd connectivity airplane-mode enable; sleep 2
adb shell settings put secure immersive_mode_confirmations confirmed   # Android's first-time full-screen tip would swallow the back press
# Pop-ups about other apps freezing (the launcher, Google's apps) would cover the game and swallow the taps. A freeze of our own app still fails the test, see the end.
adb shell settings put global hide_error_dialogs 1
# A fresh emulator is busy with Google's own apps for a while; wait until it is calm (at most 3 minutes), so that our app is measured, not theirs.
for i in $(seq 18); do L=$(adb shell cat /proc/loadavg | cut -d' ' -f1); echo "load $L"; awk "BEGIN{exit !($L<3)}" && break; sleep 10; done
adb logcat -c; adb shell am start -W -n $PKG/com.mychess3d.MainActivity
shot() { adb exec-out screencap -p > smoke/$1.png; }
alive() { [ "$(timeout 10 adb get-state 2>/dev/null)" = device ] || { echo "FAIL: the emulator itself stopped at: $1"; exit 1; }; }
js() { timeout 100 node scripts/cdp.mjs "$1"; }
attach() { sleep 5; PID=$(adb shell pidof $PKG | tr -d '\r'); adb forward tcp:9222 localabstract:webview_devtools_remote_$PID; for i in $(seq 40); do [ "$(js 'typeof vc' 2>/dev/null)" = object ] && { echo "game ready after $SECONDS s"; return; }; sleep 2; done; echo "FAIL: game did not start"; FAIL=1; }
SECONDS=0; attach; sleep 5; shot home
if [ $PKG = com.mychess3d.app ]; then   # the app for everyone: a new player fills in the details first
  [ "$(js '!!document.querySelector(".welcome")&&!vc.store.ready&&vc.store.name===""')" = true ] && echo "OK: asks who is playing" || { echo "FAIL: details page"; FAIL=1; }
  js "(()=>{const q=t=>[...document.querySelectorAll('.welcome button')].find(b=>b.textContent===t).click();q('${WHO:-Girl}');document.querySelector('#nm').value='Meenu';q('Ammu');q('Start playing')})()"; sleep 4; alive 'new player'; shot player
  [ "$(js 'vc.store.name+vc.store.pet+vc.store.kid+document.querySelector("h1").textContent')" = "MeenuAmmu$(echo ${WHO:-Girl} | tr A-Z a-z)Meenu’sChess" ] && echo "OK: player saved" || { echo "FAIL: player: $(js 'vc.store.name+vc.store.pet+vc.store.kid+document.querySelector("h1").textContent')"; FAIL=1; }
fi
echo "info: $(js 'JSON.stringify({info:vc.view.info(),dpr:devicePixelRatio,w:innerWidth,h:innerHeight,online:navigator.onLine})')"
js "vc.load([],{mode:'ai',human:'w',level:3})"; sleep 12
for s in e2 e4; do read -r x y < <(js "(()=>{const q=vc.view.screen('$s');return Math.round(q.x*devicePixelRatio)+' '+Math.round(q.y*devicePixelRatio)})()"); echo "tap $s $x $y"; adb shell input tap $x $y; sleep 2; done
sleep 15; alive 'first moves'; shot game; P=$(js 'vc.game.ply'); echo "moves played: $P"; [ "$P" = 2 ] || { echo "FAIL: expected my move and the computer's reply"; FAIL=1; }
adb shell input keyevent BACK; sleep 6; shot back; [ "$(js 'document.body.dataset.screen')" = home ] && echo "OK: back button" || { echo "FAIL: back button"; FAIL=1; }
adb shell am force-stop $PKG; adb shell am start -W -n $PKG/com.mychess3d.MainActivity >/dev/null; SECONDS=0; attach
[ $PKG != com.mychess3d.app ] || { [ "$(js 'vc.store.name')" = Meenu ] && echo "OK: player kept after restart" || { echo "FAIL: player lost"; FAIL=1; }; }
[ "$(js 'vc.store.game.moves.length')" = 2 ] && echo "OK: game kept after restart" || { echo "FAIL: saved game"; FAIL=1; }
# Legend Mode: opens only after the Crown Keeper, a wrong move costs a life, the secret world opens after the last boss.
if [ "$(js 'vc.stops.includes("grand")')" = true ]; then
  js "(()=>{const i=vc.stops.indexOf('keeper');for(const s of vc.stops.slice(0,i+1))vc.store.adv.stars[s]=2;vc.adventure();vc.adv.begin(i+1)})()"; sleep 8; alive 'Legend Mode'; shot legend
  js "(()=>{const v=vc.adv,good=v.quests[v.round][v.step*2+1],m=v.c.moves({verbose:true}).find(m=>m.lan!==good&&!m.san.endsWith('#')&&!m.promotion);v.tap(m.from);v.tap(m.to)})()"; sleep 10; shot life
  [ "$(js 'vc.adv.hearts')" = 2 ] && echo "OK: Legend Mode, one life lost" || { echo "FAIL: Legend Mode lives: $(js 'vc.adv.hearts')"; FAIL=1; }
  js "vc.adv.begin(vc.stops.indexOf('scout'))"; sleep 8; js "(()=>{vc.adv.tap('e2');vc.adv.tap('e4')})()"; sleep 15; shot boss
  [ "$(js 'vc.store.adv.duel.moves.length')" = 2 ] && echo "OK: Legend boss answers, game kept" || { echo "FAIL: Legend boss"; FAIL=1; }
  js "(()=>{for(const s of vc.stops)vc.store.adv.stars[s]??=2;vcBack();vcBack()})()"; sleep 4; js "document.querySelector('.world.lava').click()"; sleep 8; alive 'Lava'; shot lava
  [ "$(js 'vc.store.theme')" = lava ] && echo "OK: secret world" || { echo "FAIL: secret world: $(js 'vc.store.theme')"; FAIL=1; }
fi
# What the newer app shell can do, then a won game up to the winner's card.
if [ "$(js 'typeof (window.ChessApp||window.VibhuApp).shareFile')" = function ]; then
  [ "$(js '(window.ChessApp||window.VibhuApp).saveFile("t.jpg","image/jpeg",document.createElement("canvas").toDataURL("image/jpeg").split(",")[1])')" = true ] && echo "OK: picture saved in the gallery" || { echo "FAIL: save picture"; FAIL=1; }
  [ "$(js '(window.ChessApp||window.VibhuApp).openUrl("file:///sdcard/x")')" = false ] && echo "OK: only web, mail, phone links open" || { echo "FAIL: openUrl"; FAIL=1; }
  js "vc.load('e2e4 e7e5 d1h5 b8c6 f1c4 g8f6'.split(' '),{mode:'ai',level:3});setTimeout(()=>vc.commit('h5','f7'),1500)"; sleep 5; shot mate; sleep 5; shot fireworks; sleep 35; alive 'checkmate'; shot card
  [ "$(js '!!document.querySelector(".wincard canvas")')" = true ] && echo "OK: winner's card" || { echo "FAIL: winner's card"; FAIL=1; }
  js "document.querySelector('.winrow .primary').click()"; sleep 6; shot share; adb shell dumpsys activity activities | grep -m1 -E "ResumedActivity.*(Chooser|Resolver|intentresolver)" && echo "OK: share sheet" || { echo "FAIL: share sheet"; FAIL=1; }
  adb shell input keyevent BACK; sleep 3
fi
# Abilities kept ready for later: Bluetooth, speech, links. No second device here, so only that they answer and nothing crashes.
if [ "$(js 'typeof (window.ChessAppMore||window.VibhuAppMore)')" = object ]; then
  js "window.M=window.ChessAppMore||window.VibhuAppMore;window.got=[];const o=vcNative;vcNative=(n,v)=>{got.push([n,v]);o(n,v)};1"
  for p in RECORD_AUDIO BLUETOOTH_SCAN BLUETOOTH_CONNECT BLUETOOTH_ADVERTISE; do adb shell pm grant $PKG android.permission.$p; done
  echo "info: bluetooth $(js 'M.nearState()') needs '$(js 'M.nearNeeds()')' listens $(js 'M.canListen()')"
  js "M.nearFind();M.nearJoin('00:11:22:33:44:55');M.listen('ta-IN');1"; sleep 14; js "M.stopListening();M.nearStop();M.orient('landscape');M.orient('');1"; echo "info: answers $(js 'JSON.stringify(got)')"
  js "got.length=0;M.nearHost();1"; sleep 5; shot near; adb shell input keyevent BACK; sleep 2; js "M.nearStop();1"
  [ "$(js 'M.nearSend("x")')" = false ] && echo "OK: nearby play answers" || { echo "FAIL: nearby play"; FAIL=1; }
  adb shell am start -W -a android.intent.action.VIEW -d 'https://games.uvforge.in/chess#K4B5V' $PKG >/dev/null; sleep 4; alive link; shot link
  [ "$(js 'document.querySelector("#code")?.value')" = K4B5V ] && echo "OK: invitation link opens the app" || { echo "FAIL: invitation link: $(js 'document.querySelector("#code")?.value+"|"+location.href')"; FAIL=1; }
fi
timeout 60 adb logcat -d > smoke/log.txt; grep -E "FATAL EXCEPTION|ANR in $PKG" -A6 smoke/log.txt | head -20; grep -A3 "FATAL EXCEPTION" smoke/log.txt | grep -q "$PKG" && { echo "FAIL: crash"; FAIL=1; }
grep -q "ANR in $PKG" smoke/log.txt && { echo "FAIL: our app froze"; FAIL=1; }
[ $FAIL = 0 ] && echo "ALL OK"; exit $FAIL
