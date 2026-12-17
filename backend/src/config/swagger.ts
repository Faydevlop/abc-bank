import path from "path";
import swaggerJsdoc from "swagger-jsdoc";

const options: swaggerJsdoc.Options = {
  definition: {
    openapi: "3.0.3",

    info: {
      title: "ABC Bank API",
      version: "1.0.0",
      description: "REST API documentation for ABC Bank",
    },

    servers: [
      {
        url: "http://localhost:5000",
        description: "Local development server",
      },
    ],

    components: {
      securitySchemes: {
        cookieAuth: {
          type: "apiKey",
          in: "cookie",
          name: "accessToken",
          description: "JWT access token stored in an HttpOnly cookie",
        },
      },

      schemas: {
        RegisterRequest: {
          type: "object",
          required: ["name", "email", "password"],
          properties: {
            name: {
              type: "string",
              example: "Athul Devan",
            },
            email: {
              type: "string",
              format: "email",
              example: "athul@example.com",
            },
            userName: {
              type: "string",
              example: "athul123",
            },
            password: {
              type: "string",
              format: "password",
              example: "StrongPassword123",
            },
          },
        },

        LoginRequest: {
          type: "object",
          required: ["email", "password"],
          properties: {
            email: {
              type: "string",
              format: "email",
              example: "athul@example.com",
            },
            password: {
              type: "string",
              format: "password",
              example: "StrongPassword123",
            },
          },
        },

        ApiResponse: {
          type: "object",
          properties: {
            status: {
              type: "string",
              example: "success",
            },
            message: {
              type: "string",
              example: "Operation completed successfully",
            },
          },
        },
      },
    },
  },

  // Resolved from this file's location so it works under tsx (src) and after build (dist).
  // glob needs forward slashes, so normalise the Windows separators path.join produces.
  apis: [path.join(__dirname, "../routes/**/*.{ts,js}").replace(/\\/g, "/")],
};

const swaggerSpec = swaggerJsdoc(options);

export default swaggerSpec;
