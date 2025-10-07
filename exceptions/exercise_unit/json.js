// @ts-check
/* eslint-disable @typescript-eslint/no-unused-vars */

import ParseError from './ParseError.js'

// BEGIN (write your solution here)
export const parseJson = (json) => {
  try {
    return JSON.parse(json)
  }
  catch (e) {
    throw new ParseError('Invalid JSON string')
  }
}

export default parseJson
// END

const json = '{ "key": "value" }';
parseJson(json); // { key: 'value' }

const incorrectJson = '{ key": "value" }';
parseJson(incorrectJson); // => ParseError: Invalid JSON string