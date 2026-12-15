function gcd(a, b) {
    a = Math.abs(a);
    b = Math.abs(b);

    while (b !== 0) {
        const temp = b;
        b = a % b;
        a = temp;
    }

    return a;
}

function lcm(a, b) {
    if (a === 0 || b === 0) return 0;
    return Math.abs(a / gcd(a, b)) * Math.abs(b);
}

const http = require('node:http');

const host = '0.0.0.0';
const port = process.env.PORT || 3000;


const server = http.createServer((req, res) => {

    const url = new URL(req.url, `http://${req.headers.host}`); //

    if (req.method === 'GET' && url.pathname === '/dasha_manko01_mail_ru') {

        const a = Number(url.searchParams.get('x'));
        const b = Number(url.searchParams.get('y'));

        if (
            url.searchParams.get('x') === null ||
            url.searchParams.get('y') === null ||

            !Number.isSafeInteger(a) ||
            !Number.isSafeInteger(b) ||
            a <= 0 ||
            b <= 0
        ) {

            res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' });
            res.end('NaN');
        } else {
            let nok = lcm(a, b);

            res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' });
            res.end(String(nok));
        }

    } else {
        res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
        res.end('Not Found');
    }
});


server.listen(port, host, () => {
    console.log(`Сервер запущен: http://${host}:${port}`);
});
