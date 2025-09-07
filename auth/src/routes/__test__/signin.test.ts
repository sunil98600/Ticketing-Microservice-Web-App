import request from 'supertest'
import {app} from '../../app'

it('fails when email does not exist', async ()=>{
  return request(app)
    .post('/api/users/signin')
    .send({
      email : 'admin@admin.com',
      password : 'password'
    })
    .expect(400)
})

it('fails when incorect password is provided', async ()=>{
  await request(app)
    .post('/api/users/signup')
    .send({
      email : 'admin@admin.com',
      password : 'password'
    })
    .expect(201)

  await request(app)
    .post('/api/users/signin')
    .send({
      email : 'admin@admin.com',
      password : "jhfy"
    })
    .expect(400)
})

it('should set cookie on succesful login', async ()=>{
  await request(app)
    .post('/api/users/signup')
    .send({
      email : 'admin@admin.com',
      password : 'password'
    })
    .expect(201)

  const response = await request(app)
    .post('/api/users/signin')
    .send({
      email : 'admin@admin.com',
      password : "password"
    })
    .expect(200)

  expect(response.get('Set-Cookie')).toBeDefined();
})