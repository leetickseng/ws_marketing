export interface SendMessageOptions {
  apiUrl: string;
  apiKey: string;
  instance: string;
}

export class WhatsAppService {
  private static async request(
    endpoint: string,
    options: SendMessageOptions,
    method: string = "POST",
    body?: any
  ) {
    const url = `${options.apiUrl}/message/${endpoint}/${options.instance}`;
    const response = await fetch(url, {
      method,
      headers: {
        "Content-Type": "application/json",
        apikey: options.apiKey,
      },
      body: body ? JSON.stringify(body) : undefined,
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || "Failed to communicate with WhatsApp API");
    }

    return await response.json();
  }

  static async sendText(
    phone: string,
    text: string,
    options: SendMessageOptions
  ) {
    return this.request("sendText", options, "POST", {
      number: phone,
      text,
    });
  }

  static async sendImage(
    phone: string,
    imageUrl: string,
    caption: string,
    options: SendMessageOptions
  ) {
    return this.request("sendMedia", options, "POST", {
      number: phone,
      media: imageUrl,
      mediatype: "image",
      caption,
    });
  }

  static async sendDocument(
    phone: string,
    documentUrl: string,
    fileName: string,
    options: SendMessageOptions
  ) {
    return this.request("sendMedia", options, "POST", {
      number: phone,
      media: documentUrl,
      mediatype: "document",
      fileName,
    });
  }

  static async getSessionStatus(options: SendMessageOptions) {
    const url = `${options.apiUrl}/instance/connectionState/${options.instance}`;
    const response = await fetch(url, {
      method: "GET",
      headers: {
        apikey: options.apiKey,
      },
    });

    if (!response.ok) {
      throw new Error("Failed to get session status");
    }

    return await response.json();
  }

  static async getQRCode(options: SendMessageOptions) {
    const url = `${options.apiUrl}/instance/connect/${options.instance}`;
    const response = await fetch(url, {
      method: "GET",
      headers: {
        apikey: options.apiKey,
      },
    });

    if (!response.ok) {
      throw new Error("Failed to get QR code");
    }

    return await response.json();
  }
}
