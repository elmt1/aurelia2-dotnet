namespace Aurelia2.DotNet.Web.Api;

public class SecurityHeadersMiddleware(RequestDelegate next)
{
    private readonly RequestDelegate next = next;

    public async Task Invoke(HttpContext context)
    {
        context.Response.Headers.ContentSecurityPolicy =
            "default-src 'self';" +
            " script-src 'self' https://challenges.cloudflare.com;" +
            " frame-src 'self' https://challenges.cloudflare.com;" +
            " style-src 'self' 'unsafe-inline';";
        context.Response.Headers.XContentTypeOptions = "nosniff";
        context.Response.Headers.XFrameOptions = "DENY";
        context.Response.Headers.XXSSProtection = "1; mode=block";
        context.Response.Headers["Referrer-Policy"] = "no-referrer";
        context.Response.Headers.StrictTransportSecurity = "max-age=31536000; includeSubDomains; preload";
        context.Response.Headers["Permissions-Policy"] = "geolocation=(self), microphone=(), camera=(), usb=(), midi=(), magnetometer=(), fullscreen=('self' 'https://challenges.cloudflare.com'), payment=()";

        await this.next(context);
    }
}