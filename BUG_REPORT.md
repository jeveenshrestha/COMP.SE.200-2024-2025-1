# Bugs Found

## #1 - filter.js:27

`const result = [[]]` should be `const result = []`

- Returns `[[]]` instead of `[]` when no match found
- Test: "should return an empty array when no match found"
