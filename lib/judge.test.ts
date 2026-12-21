import { describe, expect, it } from "vitest"
import { MIN_TOKEN_LENGTH, isJudgeEmail, judgeEmailFor, parseJudgeLinks } from "./judge"

const A = "a".repeat(MIN_TOKEN_LENGTH)
const B = "b".repeat(MIN_TOKEN_LENGTH + 8)
const RAW = `${A}:juri-1@try-rex.com, ${B}:Juri-2@Try-Rex.com`

describe("parseJudgeLinks", () => {
  it.each([
    ["unset", undefined, 0],
    ["empty", "", 0],
    ["two links, spaces and case tidied", RAW, 2],
    ["token too short", `${"a".repeat(MIN_TOKEN_LENGTH - 1)}:j@x.com`, 0],
    ["no colon", `${A}j@x.com`, 0],
    ["not an email", `${A}:juri`, 0],
    ["one good, one bad", `${A}:j@x.com,short:k@x.com`, 1],
  ])("%s", (_, raw, size) => {
    expect(parseJudgeLinks(raw).size).toBe(size)
  })
})

describe("judgeEmailFor", () => {
  it.each([
    [A, "juri-1@try-rex.com"],
    [B, "juri-2@try-rex.com"],
    [A.slice(1), null],
    [A + "a", null],
    ["", null],
    ["juri-1@try-rex.com", null],
  ])("token %j signs into %j", (token, email) => {
    expect(judgeEmailFor(RAW, token)).toBe(email)
  })

  it("opens nothing when JUDGE_LINKS is unset", () => {
    expect(judgeEmailFor(undefined, A)).toBeNull()
  })
})

describe("isJudgeEmail", () => {
  it.each([
    ["juri-1@try-rex.com", true],
    [" JURI-2@try-rex.com ", true],
    ["someone@try-rex.com", false],
    [undefined, false],
  ])("%j is a judge: %s", (email, judge) => {
    expect(isJudgeEmail(RAW, email)).toBe(judge)
  })

  it("is nobody once JUDGE_LINKS is removed", () => {
    expect(isJudgeEmail(undefined, "juri-1@try-rex.com")).toBe(false)
  })
})
