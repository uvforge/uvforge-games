// Runs one expression in the app's web page through the debugging port and prints the result.
const [t] = await (await fetch('http://127.0.0.1:9222/json')).json(), w = new WebSocket(t.webSocketDebuggerUrl)
w.onopen = () => w.send(JSON.stringify({ id: 1, method: 'Runtime.evaluate', params: { expression: process.argv[2], awaitPromise: true, returnByValue: true } }))
w.onmessage = e => { const m = JSON.parse(e.data); if (m.id === 1) { console.log(m.result.exceptionDetails ? 'ERR ' + m.result.exceptionDetails.exception?.description : String(m.result.result.value ?? '')); process.exit() } }
setTimeout(() => { console.log('ERR timeout'); process.exit(1) }, 30000)
