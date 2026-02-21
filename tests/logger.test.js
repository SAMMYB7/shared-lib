const logger = require("../src/logger");

describe("Logger", () => {
  test("info method exists", () => {
    expect(typeof logger.info).toBe("function");
  });

  test("error method exists", () => {
    expect(typeof logger.error).toBe("function");
  });

  test("setLevel changes log level", () => {
    logger.setLevel("ERROR");
    // After setting to ERROR, only error logs should appear
    const spy = jest.spyOn(console, "log").mockImplementation();
    logger.info("should not print");
    expect(spy).not.toHaveBeenCalled();
    spy.mockRestore();
  });

  test("logs at correct level", () => {
    logger.setLevel("DEBUG");
    const spy = jest.spyOn(console, "log").mockImplementation();
    logger.debug("debug message");
    expect(spy).toHaveBeenCalled();
    spy.mockRestore();
  });
});
