package middleware

import "github.com/gin-gonic/gin"

func SecurityHeaders() gin.HandlerFunc {
	return func(c *gin.Context) {
		headers := c.Writer.Header()
		if headers.Get("X-Content-Type-Options") == "" {
			headers.Set("X-Content-Type-Options", "nosniff")
		}
		if headers.Get("X-Frame-Options") == "" {
			headers.Set("X-Frame-Options", "SAMEORIGIN")
		}
		if headers.Get("Referrer-Policy") == "" {
			headers.Set("Referrer-Policy", "strict-origin-when-cross-origin")
		}
		if headers.Get("Permissions-Policy") == "" {
			headers.Set("Permissions-Policy", "camera=(), microphone=(), geolocation=(), payment=(), usb=()")
		}
		if headers.Get("Content-Security-Policy") == "" {
			headers.Set("Content-Security-Policy", "default-src 'self'; script-src 'self' 'unsafe-inline' https://analytics.umami.is https://www.googletagmanager.com https://www.google-analytics.com; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob: https:; font-src 'self' data:; connect-src 'self' http: https: ws: wss:; frame-src 'self' https:; object-src 'none'; base-uri 'self'; frame-ancestors 'self'; form-action 'self'")
		}
		c.Next()
	}
}
