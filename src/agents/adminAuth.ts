import {
  timingSafeEqual,
} from "node:crypto";

export function isAgentAdminAuthorized(
  request: Request
) {
  const expected =
    process.env.AGENT_ADMIN_TOKEN;

  if (!expected) {
    return {
      allowed: false,
      reason:
        "AGENT_ADMIN_TOKEN is not configured on the server.",
    };
  }

  const header =
    request.headers.get(
      "authorization"
    );

  const supplied =
    header?.startsWith(
      "Bearer "
    )
      ? header.slice(7)
      : "";

  if (!supplied) {
    return {
      allowed: false,
      reason:
        "Missing admin token.",
    };
  }

  const expectedBuffer =
    Buffer.from(expected);
  const suppliedBuffer =
    Buffer.from(supplied);

  if (
    expectedBuffer.length !==
    suppliedBuffer.length
  ) {
    return {
      allowed: false,
      reason:
        "Invalid admin token.",
    };
  }

  return {
    allowed:
      timingSafeEqual(
        expectedBuffer,
        suppliedBuffer
      ),
    reason:
      "Authorized.",
  };
}
