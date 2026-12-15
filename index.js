function gcd(a, b) {
    while (b !== 0n) {
        const temp = b;
        b = a % b;
        a = temp;
    }

    return a;
}

function lcm(a, b) {
    if (a === 0n || b === 0n) return 0n;

    return (a / gcd(a, b)) * b;
}

const http = require('node:http');

const host = '0.0.0.0';
const port = process.env.PORT || 3000;

const server = http.createServer((req, res) => {
    const url = new URL(req.url, `http://${req.headers.host}`);

    if (req.method === 'GET' && url.pathname === '/dasha_manko01_mail_ru') {
        const x = url.searchParams.get('x');
        const y = url.searchParams.get('y');

        if (
            x === null ||
            y === null ||
            !/^\d+$/.test(x) ||
            !/^\d+$/.test(y)
        ) {
            res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' });
            res.end('NaN');
            return;
        }

        const a = BigInt(x);
        const b = BigInt(y);

        // Натуральные числа должны быть больше нуля
        if (a <= 0n || b <= 0n) {
            res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' });
            res.end('NaN');
            return;
        }

        const nok = lcm(a, b);

        res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' });
        res.end(nok.toString());

    } else {
        res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
        res.end('Not Found');
    }
});

server.listen(port, host, () => {
    console.log(`Сервер запущен: http://${host}:${port}`);
});
