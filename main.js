function listToArray(list) {
  //given a list
  //convert given list to an array
  //{value: 1, next: {value: 2, next: {value: 3, next: null}}} => [1,2,3]
  //
  if(list === null){
    return []
  }
  
  return[list.value,...listToArray(list.next)]
    

  //write your code here
}