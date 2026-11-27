# Bugs Found

## #1 - filter.js:27

`const result = [[]]` should be `const result = []`

- Returns `[[]]` instead of `[]` when no match found
- Test: "should return an empty array when no match found"

## #2 - clamp.js:24-25

Ternary operators reversed - should swap condition and values:
```javascript
// WRONG (lines 24-25)
number = number >= upper ? number : upper
number = number <= lower ? number : lower

// CORRECT
number = number >= upper ? upper : number
number = number <= lower ? lower : number
```

- Example: `clamp(10, -5, 5)` returns `-5` instead of `5`

## #3 - defaultTo.js:20

Uses `==` instead of `===` - treats null same as undefined:
```javascript
// WRONG
return value == null ? defaultValue : value

// CORRECT
return (value === undefined || Number.isNaN(value)) ? defaultValue : value
```

- `null` is a valid value (intentional), `undefined` means "not provided"
- Example: `defaultTo(null, 'default')` returns `'default'` instead of `null`
- Test: "should return null if provided"
