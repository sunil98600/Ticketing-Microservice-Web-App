import request from "supertest";
import {app} from '../../app'

it('returns a 201 on successful signup', async () =>{
  return request(app)
    .post("/api/users/signup")
    .send({
      email : "admin@admin.com",
      password : 'password'
    })
    .expect(201);
})
it('returns a 400 on invalid email', async () =>{
  return request(app)
    .post("/api/users/signup")
    .send({
      email : "admin.com",
      password : 'password'
    })
    .expect(400);
})
it('returns a 400 on invalid password', async () =>{
  return request(app)
    .post("/api/users/signup")
    .send({
      email : "admin@admin.com",
      password : 'pa'
    })
    .expect(400);
})
it('returns a 400 on missing email and password', async () =>{
  await request(app)
    .post("/api/users/signup")
    .send({
      email : "admin@admin.com",
    })
    .expect(400);
  await request(app)
    .post("/api/users/signup")
    .send({
      password : 'password'
    })
    .expect(400);
})

it('disallows duplicate email', async () =>{
  await request(app)
    .post("/api/users/signup")
    .send({
      email : "admin@admin.com",
      password : 'password'
    })
    .expect(201)
  await request(app)
    .post("/api/users/signup")
    .send({
      email : "admin@admin.com",
      password : 'password'
    })
    .expect(400)

    
})

it('sets a cookie after a succesful signup', async () =>{
  const response = await request(app)
    .post("/api/users/signup")
    .send({
      email : "admin@admin.com",
      password : 'password'
    })
    .expect(201)
  
  expect(response.get('Set-Cookie')).toBeDefined();
})