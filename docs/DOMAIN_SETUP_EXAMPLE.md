# Domain Setup Example

## After You Verify a Domain in Resend

Once your domain is verified, update these files:

### 1. Update Environment Variables

Add to `.env.local`:
```bash
# Your verified domain email
FROM_EMAIL=hello@yourdomain.com
```

### 2. Update Email Sender

Edit `lib/email.ts` and change both occurrences:

**From:**
```typescript
from: 'Taiwo Ayomide <onboarding@resend.dev>',
```

**To:**
```typescript
from: 'Taiwo Ayomide <hello@yourdomain.com>',
```

Or use the environment variable:
```typescript
from: `Taiwo Ayomide <${process.env.FROM_EMAIL || 'onboarding@resend.dev'}>`,
```

### 3. Test

1. Restart your dev server: `npm run dev`
2. Fill out the intake form with ANY email address
3. Complete the conversation
4. Email should arrive from `hello@yourdomain.com`

## Common DNS Records for Resend

When you add a domain to Resend, you'll typically need to add these records to your DNS:

### MX Record (for receiving bounces)
```
Type: MX
Name: @ (or leave blank)
Value: feedback-smtp.us-east-1.amazonses.com
Priority: 10
```

### SPF Record (prevents spam)
```
Type: TXT
Name: @ (or leave blank)
Value: v=spf1 include:amazonses.com ~all
```

### DKIM Record (email authentication)
```
Type: TXT
Name: resend._domainkey
Value: [long string provided by Resend]
```

### Return Path (optional)
```
Type: CNAME
Name: em9876
Value: [value provided by Resend]
```

## Where to Add DNS Records

### Namecheap
1. Domain List → Manage
2. Advanced DNS tab
3. Add New Record

### Cloudflare
1. Select domain
2. DNS → Records
3. Add record

### GoDaddy
1. My Products → DNS
2. Manage DNS
3. Add record

## Verification Time

- Usually takes 5-30 minutes
- Can take up to 24 hours in rare cases
- Check status in Resend dashboard

## Testing After Setup

Visit: http://localhost:3000/api/test-email?email=any-email@example.com

Should work with any email address once domain is verified!
