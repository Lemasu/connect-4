export function setInList(lst, idx, val) {
  const newList = lst.concat()
  newList[idx] = val
  return newList
}

export function setInObj(obj, attr, val) {
  const newObject = Object.create(Object.getPrototypeOf(obj))
  Object.assign(newObject, obj)
  newObject[attr] = val
  return newObject
}
