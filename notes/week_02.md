```
madha@LappyTop MINGW64 /c/dev/watchdog (main)
$ curl -v https://api.github.com
* Host api.github.com:443 was resolved.
* IPv6: (none)
* IPv4: 20.207.73.85
*   Trying 20.207.73.85:443...
* schannel: disabled automatic use of client certificate
* ALPN: curl offers http/1.1
* ALPN: server accepted http/1.1
* Connected to api.github.com (20.207.73.85) port 443
* using HTTP/1.x
> GET / HTTP/1.1
> Host: api.github.com
> User-Agent: curl/8.15.0
> Accept: */*
>
* Request completely sent off
* schannel: remote party requests renegotiation
* schannel: renegotiating SSL/TLS connection
* schannel: SSL/TLS connection renegotiated
* schannel: remote party requests renegotiation
* schannel: renegotiating SSL/TLS connection
* schannel: SSL/TLS connection renegotiated
< HTTP/1.1 200 OK
< Date: Fri, 23 Oct 2026 08:23:37 GMT
< Cache-Control: public, max-age=60, s-maxage=60
< Vary: Accept,Accept-Encoding, Accept, X-Requested-With
< x-github-api-version-selected: 2022-11-28
< Access-Control-Expose-Headers: ETag, Link, Location, Retry-After, X-GitHub-OTP, X-RateLimit-Limit, X-RateLimit-Remaining, X-RateLimit-Used, X-RateLimit-Resource, X-RateLimit-Reset, X-OAuth-Scopes, X-Accepted-OAuth-Scopes, X-Poll-Interval, X-GitHub-Media-Type, X-GitHub-SSO, X-GitHub-Request-Id, Deprecation, Sunset, Warning
< Access-Control-Allow-Origin: *
< Strict-Transport-Security: max-age=31536000; includeSubdomains; preload
< X-Frame-Options: deny
< X-Content-Type-Options: nosniff
< X-XSS-Protection: 0
< Referrer-Policy: origin-when-cross-origin, strict-origin-when-cross-origin
< Content-Security-Policy: default-src 'none'
< Server: github.com
< x-trace-id: dbc8640c20a441b98dee7992077017f8
< x-span-id: 8ad28b387102424b
< x-parent-span-id: a296066846804ad2
< x-trace-flags: 01
< x-glb-via: site=gc-cus-02 service=api
< Content-Type: application/json; charset=utf-8
< X-GitHub-Media-Type: github.v3; format=json
< ETag: W/"4f825cc84e1c733059d46e76e6df9db557ae5254f9625dfe8e1b09499c449438"
< Accept-Ranges: bytes
< X-RateLimit-Limit: 60
< X-RateLimit-Remaining: 58
< X-RateLimit-Used: 2
< X-RateLimit-Resource: core
< X-RateLimit-Reset: 1792747124
< Content-Length: 2262
< X-GitHub-Request-Id: 4BED:15D392:A86989:EEE97D:6ADB1997
< x-github-edge-region: centralindia
<
{"current_user_url":"https://api.github.com/user","current_user_authorizations_html_url":"https://github.com/settings/connections/applications{/client_id}","authorizations_url":"https://api.github.com/authorizations","code_search_url":"https://api.github.com/search/code?q={query}{&page,per_page,sort,order}","commit_search_url":"https://api.github.com/search/commits?q={query}{&page,per_page,sort,order}","emails_url":"https://api.github.com/user/emails","emojis_url":"https://api.github.com/emojis","events_url":"https://api.github.com/events","feeds_url":"https://api.github.com/feeds","followers_url":"https://api.github.com/user/followers","following_url":"https://api.github.com/user/following{/target}","gists_url":"https://api.github.com/gists{/gist_id}","hub_url":"https://api.github.com/hub","issue_search_url":"https://api.github.com/search/issues?q={query}{&page,per_page,sort,order}","issues_url":"https://api.github.com/issues","keys_url":"https://api.github.com/user/keys","label_search_url":"https://api.github.com/search/labels?q={query}&repository_id={repository_id}{&page,per_page}","notifications_url":"https://api.github.com/notifications","organization_url":"https://api.github.com/orgs/{org}","organization_repositories_url":"https://api.github.com/orgs/{org}/repos{?type,page,per_page,sort}","organization_teams_url":"https://api.github.com/orgs/{org}/teams","public_gists_url":"https://api.github.com/gists/public","rate_limit_url":"https://api.github.com/rate_limit","repository_url":"https://api.github.com/repos/{owner}/{repo}","repository_search_url":"https://api.github.com/search/repositories?q={query}{&page,per_page,sort,order}","current_user_repositories_url":"https://api.github.com/user/repos{?type,page,per_page,sort}","starred_url":"https://api.github.com/user/starred{/owner}{/repo}","starred_gists_url":"https://api.github.com/gists/starred","topic_search_url":"https://api.github.com/search/topics?q={query}{&page,per_page}","user_url":"https://api.github.com/users/{user}","user_organizations_url":"https://api.github.com/user/orgs","user_repositories_url":"https://api.github.com/users/{user}/repos{?type,page,per_page,sort}","user_search_url":"https://api.github.com/search/users?q={query}{&page,per_page,sort,order}"}* Connection #0 to host api.github.com left intact

```

curl -v https://api.github.com
Method: GET
Path: /
Request headers:

1. Host: api.github.com. tells where the request is being sent to. the reciever or host literally.

2. User-Agent: curl/8.15.0. The client or the one that the user uses to make the request.

3. Accept: _/_ . Tells what content type you can read and "/" means anything. a browser asking for JSON will send "Accept:application/Json.

4. Status line: HTTP/1.1 200 OK : tells the protocol used, the response code and the response status.

5. Response headers: Date: Fri, 23 Oct 2026 08:23:37 GMT. When server created the request.
   < Cache-Control: public, max-age=60, s-maxage=60. Caching information and permissions. tells that my browser or any CDN can save and use the info for upto 60 seconds without requesting it again.

6. Body: A JSON object mapping names to GitHub API URLs

7. Connection #0 to host api.github.com left intact means that the curl is saying it kept the connection intact and open for reuse.

**STATUS CODES:**

- 200: The request succeeded. Usually used to signify the success for any HTTP method.
- 201: The request was successful and a new resourse was created as a result.
- 400: Bad request. The server cannot or will not process the request due to something that is percieved to be a client side error.
- 401: Unauthorised but really it means unauthenticated. the client must authenticate themselves to get access to this info.
- 404: Not found. The server cannot find the requested resource.
- 409: Conflict between current request and the current state of the server.
- 413: Content too large. The content body is larger than the length, the server allowes.
- 429: Rate Limiting. The user has sent too many requests.
- 500: Internal server error. The server has encountered a situation where it does not know how to proceed further. It is a generic error.
