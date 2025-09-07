import request from 'supertest'
import {app} from '../../app'

it('should return a current user details', async ()=>{
  
  const cookie = await global.signup();
  
  if (!cookie) {
    throw new Error("Cookie not set after signup");
  }
  const response = await request(app)
    .get("/api/users/currentuser")
    .set("Cookie", cookie)
    .send()
    .expect(200);
 
  expect(response.body.currentUser.email).toEqual("admin@admin.com");
})

it('should retun currentuser as null when not loggedin', async ()=>{
  const response = await request(app)
    .get('/api/users/currentuser')
    .send()
    .expect(200);

  expect(response.body.currentUser).toEqual(null);
})