// @ts-check

// BEGIN (write your solution here)
const getMutualFriends = (user1, user2) => {
  const userFriends1 = user1.getFriends()
  const userFriends2 = user2.getFriends()
  const result = []

  for (const user of userFriends1) {

    if (userFriends2.filter(friend => friend.id === user.id).length > 0) {
      result.push(user)
    }
  }

  return result
}
export { getMutualFriends }
// END

// teacher

const getMutualFriendsTeacher = (user1, user2) => {
  const friends1 = user1.getFriends()
  const friends2 = user2.getFriends()
  const friends2Ids = friends2.map(({ id }) => id)
  return friends1.filter(({ id }) => friends2Ids.includes(id))
}