namespace Aurelia2.DotNet.Web.Api.Services;

/// <summary>
/// An <see cref="IEmailSender"/> used when SendGrid is not configured. Logs a warning instead of sending mail.
/// </summary>
public sealed class NoOpEmailSender(ILogger<NoOpEmailSender> logger) : IEmailSender
{
    private readonly ILogger<NoOpEmailSender> logger = logger;

    public Task SendEmailAsync(string email, string subject, string htmlMessage)
    {
        logger.LogWarning(
            "Email was not sent because no email provider is configured. To: {Email}; Subject: {Subject}; Body: {HtmlMessage}",
            email,
            subject,
            htmlMessage);
        return Task.CompletedTask;
    }
}
