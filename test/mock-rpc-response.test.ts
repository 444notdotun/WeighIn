import { spawnSync } from "node:child_process";
import * as path from "node:path";
import { describe, expect, it } from "vitest";

const root = path.resolve(__dirname, "..");
const script = path.join(root, "scripts", "mock-rpc-response.js");

function run(args: string[] = []) {
  return spawnSync(process.execPath, [script, ...args], {
    cwd: root,
    encoding: "utf8",
  });
}

describe("scripts/mock-rpc-response.js", () => {
  it("outputs the default JSON-RPC 2.0 response", () => {
    const result = run();
    expect(result.status).toBe(0);
    const response = JSON.parse(result.stdout);
    expect(response.jsonrpc).toBe("2.0");
    expect(response.id).toBe(1);
    expect(response.result.cost).toEqual({ cpuInsns: "0", memBytes: "0" });
    expect(response.result.resourceConsumption).toEqual({
      cpuInstructions: "0",
      memoryBytes: "0",
      transactionBytes: "0",
    });
  });

  it("accepts space-separated flags", () => {
    const result = run([
      "--cpu",
      "500",
      "--memory",
      "1024",
      "--bytes",
      "256",
      "--id",
      "7",
    ]);
    expect(result.status).toBe(0);
    const response = JSON.parse(result.stdout);
    expect(response.id).toBe("7");
    expect(response.result.cost).toEqual({
      cpuInsns: "500",
      memBytes: "1024",
    });
    expect(response.result.resourceConsumption).toEqual({
      cpuInstructions: "500",
      memoryBytes: "1024",
      transactionBytes: "256",
    });
  });

  it("accepts equals syntax and positional arguments", () => {
    const equals = run(["--cpu=500", "--memory=1024", "--bytes=256"]);
    expect(equals.status).toBe(0);
    const equalsResponse = JSON.parse(equals.stdout);
    expect(equalsResponse.result.cost.cpuInsns).toBe("500");
    expect(equalsResponse.result.resourceConsumption.transactionBytes).toBe(
      "256",
    );

    const positional = run(["500", "1024", "256"]);
    expect(positional.status).toBe(0);
    const positionalResponse = JSON.parse(positional.stdout);
    expect(positionalResponse.result.cost).toEqual({
      cpuInsns: "500",
      memBytes: "1024",
    });
    expect(positionalResponse.result.resourceConsumption.transactionBytes).toBe(
      "256",
    );
  });

  it("truncates fractional values", () => {
    const result = run(["12.9", "8.8", "3.7"]);
    expect(result.status).toBe(0);
    const response = JSON.parse(result.stdout);
    expect(response.result.cost).toEqual({
      cpuInsns: "12",
      memBytes: "8",
    });
    expect(response.result.resourceConsumption.transactionBytes).toBe("3");
  });

  it("rejects invalid options and values", () => {
    for (const args of [
      ["--cpu", "-1"],
      ["--cpu", "abc"],
      ["--cpu"],
      ["--unknown"],
      ["-1"],
      ["abc"],
    ]) {
      const result = run(args);
      expect(result.status).toBe(1);
      expect(result.stderr.length).toBeGreaterThan(0);
    }
  });
});
