import { server } from "./tests/mocks/server";
import { beforeAll, afterEach, afterAll } from "vitest";
import "@testing-library/jest-dom";

beforeAll(() => server.listen());
afterEach(() => server.resetHandlers());
afterAll(() => server.close());
