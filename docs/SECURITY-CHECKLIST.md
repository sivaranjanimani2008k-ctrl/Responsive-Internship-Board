# Task 4 - Security Checklist

## API Security
- [x] Helmet security headers enabled.
- [x] General API rate limiting configured.
- [x] Application submission rate limiting configured.
- [x] JSON request body size limited to 10 KB.
- [x] Server-side input validation implemented.
- [x] Invalid email addresses rejected.
- [x] Duplicate applications prevented.
- [x] Internship existence checked before application submission.

## Database Security
- [x] Parameterized SQL queries used.
- [x] Unique database constraint for internship and applicant email.
- [x] Foreign key relationship configured.

## Frontend Security
- [x] Client-side form validation implemented.
- [x] API errors displayed to users.
- [x] Submit button disabled while submitting.
- [x] Dynamic content inserted using textContent.

## Verification
- [x] Security headers checked locally.
- [x] Application submission tested.
- [x] Duplicate application tested.
- [x] Invalid email tested on frontend and backend.
- [x] Mobile layout checked at 360px.

## Pending Before Production
- [ ] Deploy backend using HTTPS.
- [ ] Configure production frontend API URL.
- [ ] Test API rate-limit threshold.
- [ ] Test frontend network failure and retry.
