Facebook-API
===
### env Guide
PORT=8899   
DATABASE_URL=DATABASE_URL="mysql://root:Attachai201041@localhost:3306/fakebook"
JYW_SECRET=HOLLY_SHOOT

---

### Service

|path |method |authen |params |query |body |
|:-- |:-- |:-- |:-- |:-- |:-- |
|/api/auth/login|post|-|-|-| {identity, password}
|/api/auth/register|post|-|-|-| {identity, firstName, lastName, password, confirmPassword}
|/api/auth/me|get|y|-|-|-|
|/api/post|get|y|-|-|-|
|/api/post|post|y|-|-|{message, image(file)}
|/api/post/:id|put|y|id|-|{message, image(file)}
|/api/post/:id|delete|y|id|-|-
|/api/post/:id/comment|post|y|id|-|{message}
|/api/post/:id/like|post|y|id|-|
|/api/post/:id/like|delete|y|id|-|-