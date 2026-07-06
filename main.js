// pass an array with 2 elements
// swap the values

// will the array always have only 2 elements, no more, no less?
// the rule of 2
// is it okay to return it as a new array?

// e.g.
// swapValues(['hello', 'there'])
// results in ['there', 'hello']

// swapValues('general', 'kenobi')
// results in ('kenobi', 'general')

// swapValues('luke', 145)
// results in (145, 'luke')


// declare newArr, a new empty array
// assign it to args.reverse()
// return newArr

function swapValues(arr) {

  let newArr = arr.reverse()

  return newArr
}

console.log(swapValues(['hello', 'there']))