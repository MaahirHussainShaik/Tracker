import type { ReportHandler } from "web-vitals";

const reportWebVitals = (onPerfEntry?: ReportHandler) => {
  if (onPerfEntry && typeof onPerfEntry === "function") {
    import("web-vitals").then(({ getCLS, getFID, getFCP, getLCP, getTTFB }) => {
      getCLS(onPerfEntry);
      getFID(onPerfEntry);
      getFCP(onPerfEntry);
      getLCP(onPerfEntry);
      getTTFB(onPerfEntry);
    });
  }
};

export default reportWebVitals;
import reportWebVitals from "./reportWebVitals";

jest.mock("web-vitals", () => ({
  getCLS: jest.fn(),
  getFID: jest.fn(),
  getFCP: jest.fn(),
  getLCP: jest.fn(),
  getTTFB: jest.fn(),
}));

describe("reportWebVitals", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("does nothing when onPerfEntry is undefined", async () => {
    // Should not trigger dynamic import usage (no calls)
    reportWebVitals(undefined);

    // Wait a tick just in case
    await Promise.resolve();

    const webVitals = await import("web-vitals");
    expect(webVitals.getCLS).not.toHaveBeenCalled();
    expect(webVitals.getFID).not.toHaveBeenCalled();
    expect(webVitals.getFCP).not.toHaveBeenCalled();
    expect(webVitals.getLCP).not.toHaveBeenCalled();
    expect(webVitals.getTTFB).not.toHaveBeenCalled();
  });

  it("does nothing when onPerfEntry is not a function", async () => {
    // @ts-expect-error - intentional for test
    reportWebVitals("not-a-function");

    await Promise.resolve();

    const webVitals = await import("web-vitals");
    expect(webVitals.getCLS).not.toHaveBeenCalled();
  });

  it("calls all web-vitals functions with the provided handler", async () => {
    const handler = jest.fn();

    reportWebVitals(handler);

    // Wait for the dynamic import's promise chain to resolve
    await Promise.resolve();
    await Promise.resolve();

    const webVitals = await import("web-vitals");

    expect(webVitals.getCLS).toHaveBeenCalledTimes(1);
    expect(webVitals.getFID).toHaveBeenCalledTimes(1);
    expect(webVitals.getFCP).toHaveBeenCalledTimes(1);
    expect(webVitals.getLCP).toHaveBeenCalledTimes(1);
    expect(webVitals.getTTFB).toHaveBeenCalledTimes(1);

    expect(webVitals.getCLS).toHaveBeenCalledWith(handler);
    expect(webVitals.getFID).toHaveBeenCalledWith(handler);
    expect(webVitals.getFCP).toHaveBeenCalledWith(handler);
    expect(webVitals.getLCP).toHaveBeenCalledWith(handler);
    expect(webVitals.getTTFB).toHaveBeenCalledWith(handler);
  });

  it("does not call handler immediately (it passes handler to metrics functions)", async () => {
    const handler = jest.fn();

    reportWebVitals(handler);

    // handler shouldn't be called here because web-vitals calls it when it collects metrics
    expect(handler).not.toHaveBeenCalled();

    await Promise.resolve();
    await Promise.resolve();

    const webVitals = await import("web-vitals");
    expect(webVitals.getCLS).toHaveBeenCalled();
  });
});
