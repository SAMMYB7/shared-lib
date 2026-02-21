const { AppError, errorHandler } = require("../src/errorHandler");

describe("ErrorHandler", () => {
  test("AppError sets message and statusCode", () => {
    const err = new AppError("Not Found", 404);
    expect(err.message).toBe("Not Found");
    expect(err.statusCode).toBe(404);
    expect(err.isOperational).toBe(true);
  });

  test("AppError defaults to 500 statusCode", () => {
    const err = new AppError("Server error");
    expect(err.statusCode).toBe(500);
  });

  test("errorHandler sends JSON response", () => {
    const err = new AppError("Bad Request", 400);
    const res = {
      statusCode: null,
      body: null,
      status(code) {
        this.statusCode = code;
        return this;
      },
      json(data) {
        this.body = data;
        return this;
      },
    };

    errorHandler(err, {}, res, () => {});
    expect(res.statusCode).toBe(400);
    expect(res.body.message).toBe("Bad Request");
  });

  test("errorHandler hides non-operational error details", () => {
    const err = new Error("unexpected");
    const res = {
      statusCode: null,
      body: null,
      status(code) {
        this.statusCode = code;
        return this;
      },
      json(data) {
        this.body = data;
        return this;
      },
    };

    errorHandler(err, {}, res, () => {});
    expect(res.statusCode).toBe(500);
    expect(res.body.message).toBe("Internal Server Error");
  });
});
