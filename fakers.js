 
import{faker} from '@faker-js/faker';

const firstName = faker.person.firstName()
const lastName= faker.person.lastName()
const zipcode = faker.location.zipCode()
const email = faker.internet.email()
const password = faker.internet.password()

console.log(firstName)
console.log(lastName)
console.log(zipcode)
console.log(password)
console.log(email)
console.log('email')
console.log('email')

password="b5e4a1280b2e49aaa55dea762c20109d"