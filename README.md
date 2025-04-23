# GET-HAR-API

This NodeJS Express server provides get har dump with GET request. 

### With Docker

Build 

```bash
docker build -t get-har-api:latest .
```

Run 

```bash
docker run -d -p 3000:3000 -v /<your-har-file-folder>:/tmp get-har-api:latest #har dosyasının olduğu klasörü docker container'ın tmp dizinine bağlamalıyız
```

### Without Docker

Build

```bash
sudo npm install
```

Run

```bash
node server.js
```

## Usage

This endpoint returns all entries in har file in JSON format.

```
http://localhost:3000/get-har
```

This endpoint returns all entries after 5th entry in JSON format.
```
http://localhost:3000/get-har?after=5
```

Also in that response, we have entry count.

## Example Request and Response

```
http://localhost:3000/get-har?after=125
```


```json
{
  "entryCount": 1,
  "entries": [
    {
      "startedDateTime": "2025-04-14T11:14:18.902454+00:00",
      "time": 121431.809425354,
      "request": {
        "method": "GET",
        "url": "https://example.com/test-site",
        "httpVersion": "HTTP/2.0",
        "cookies": [],
        "headers": [
          {
            "name": "upgrade-insecure-requests",
            "value": "1"
          },
          {
            "name": "user-agent",
            "value": "Mozilla/5.0 (Linux; Android 13; Cuttlefish x86_64 phone Build/TP1A.220624.019; wv) AppleWebKit/537.36 (KHTML, like Gecko) Version/4.0 Chrome/101.0.4951.61 Mobile Safari/537.36"
          },
          {
            "name": "accept",
            "value": "text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,*/*;q=0.8,application/signed-exchange;v=b3;q=0.9"
          },
          {
            "name": "x-requested-with",
            "value": "org.chromium.webview_shell"
          },
          {
            "name": "sec-fetch-site",
            "value": "none"
          },
          {
            "name": "sec-fetch-mode",
            "value": "navigate"
          },
          {
            "name": "sec-fetch-user",
            "value": "?1"
          },
          {
            "name": "sec-fetch-dest",
            "value": "document"
          },
          {
            "name": "accept-encoding",
            "value": "gzip, deflate"
          },
          {
            "name": "accept-language",
            "value": "en-US,en;q=0.9"
          }
        ],
        "queryString": [],
        "headersSize": 656,
        "bodySize": 0
      },
      "response": {
        "status": 404,
        "statusText": "",
        "httpVersion": "HTTP/2.0",
        "cookies": [],
        "headers": [
          {
            "name": "accept-ranges",
            "value": "bytes"
          },
          {
            "name": "content-type",
            "value": "text/html"
          },
          {
            "name": "etag",
            "value": "\"84238dfc8092e5d9c0dac8ef93371a07:1736799080.121134\""
          },
          {
            "name": "last-modified",
            "value": "Mon, 13 Jan 2025 20:11:20 GMT"
          },
          {
            "name": "server",
            "value": "AkamaiNetStorage"
          },
          {
            "name": "content-length",
            "value": "1256"
          },
          {
            "name": "expires",
            "value": "Mon, 14 Apr 2025 11:16:19 GMT"
          },
          {
            "name": "cache-control",
            "value": "max-age=0, no-cache, no-store"
          },
          {
            "name": "pragma",
            "value": "no-cache"
          },
          {
            "name": "date",
            "value": "Mon, 14 Apr 2025 11:16:19 GMT"
          },
          {
            "name": "alt-svc",
            "value": "h3=\":443\"; ma=93600,h3-29=\":443\"; ma=93600,quic=\":443\"; ma=93600; v=\"43\""
          }
        ],
        "content": {
          "size": 1256,
          "compression": 0,
          "mimeType": "text/html",
          "text": "\u003C!doctype html\u003E\n\u003Chtml\u003E\n\u003Chead\u003E\n    \u003Ctitle\u003EExample Domain\u003C/title\u003E\n\n    \u003Cmeta charset=\"utf-8\" /\u003E\n    \u003Cmeta http-equiv=\"Content-type\" content=\"text/html; charset=utf-8\" /\u003E\n    \u003Cmeta name=\"viewport\" content=\"width=device-width, initial-scale=1\" /\u003E\n    \u003Cstyle type=\"text/css\"\u003E\n    body {\n        background-color: #f0f0f2;\n        margin: 0;\n        padding: 0;\n        font-family: -apple-system, system-ui, BlinkMacSystemFont, \"Segoe UI\", \"Open Sans\", \"Helvetica Neue\", Helvetica, Arial, sans-serif;\n        \n    }\n    div {\n        width: 600px;\n        margin: 5em auto;\n        padding: 2em;\n        background-color: #fdfdff;\n        border-radius: 0.5em;\n        box-shadow: 2px 3px 7px 2px rgba(0,0,0,0.02);\n    }\n    a:link, a:visited {\n        color: #38488f;\n        text-decoration: none;\n    }\n    @media (max-width: 700px) {\n        div {\n            margin: 0 auto;\n            width: auto;\n        }\n    }\n    \u003C/style\u003E    \n\u003C/head\u003E\n\n\u003Cbody\u003E\n\u003Cdiv\u003E\n    \u003Ch1\u003EExample Domain\u003C/h1\u003E\n    \u003Cp\u003EThis domain is for use in illustrative examples in documents. You may use this\n    domain in literature without prior coordination or asking for permission.\u003C/p\u003E\n    \u003Cp\u003E\u003Ca href=\"https://www.iana.org/domains/example\"\u003EMore information...\u003C/a\u003E\u003C/p\u003E\n\u003C/div\u003E\n\u003C/body\u003E\n\u003C/html\u003E\n"
        },
        "redirectURL": "",
        "headersSize": 520,
        "bodySize": 1256
      },
      "cache": {

      },
      "timings": {
        "connect": 206.382989883423,
        "ssl": 247.778177261353,
        "send": 3.27420234680176,
        "receive": 14.7533416748047,
        "wait": 120959.620714188
      },
      "serverIPAddress": "23.192.228.80"
    }
  ],
  "after": "125"
}
```