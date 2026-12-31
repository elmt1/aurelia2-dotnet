function extractResponseMessages(body: unknown): string[] {
    if (typeof body === 'string') {
        const message = body.trim();
        return message ? [message] : [];
    }

    if (Array.isArray(body)) {
        return body.flatMap(extractResponseMessages);
    }

    if (body === null || typeof body !== 'object') {
        return [];
    }

    const responseObject = body as Record<string, unknown>;
    const validationMessages = extractResponseMessages(responseObject.errors);
    if (validationMessages.length > 0) {
        return validationMessages;
    }

    const modelStateMessages = Object.values(responseObject)
        .filter(Array.isArray)
        .flatMap(extractResponseMessages);
    if (modelStateMessages.length > 0) {
        return modelStateMessages;
    }

    for (const property of ['detail', 'message', 'title']) {
        const messages = extractResponseMessages(responseObject[property]);
        if (messages.length > 0) {
            return messages;
        }
    }

    return [];
}

export async function getResponseMessages(response: Response, fallbackMessage: string): Promise<string[]> {
    const responseText = await response.text();
    if (!responseText.trim()) {
        return [fallbackMessage];
    }

    try {
        const messages = extractResponseMessages(JSON.parse(responseText) as unknown);
        return messages.length > 0 ? [...new Set(messages)] : [fallbackMessage];
    } catch {
        return [responseText.trim()];
    }
}
