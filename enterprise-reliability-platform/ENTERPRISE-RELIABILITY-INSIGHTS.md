# Enterprise Reliability Engineering Insights

## Platform Type
Social Media Platform — NigStar

## What I Learned

### Debugging
- Using log levels (info, warn, error, debug) makes it easy to filter 
  what matters in production vs development
- Performance measurement showed which operations were slow
- The logger stays silent in production to avoid exposing sensitive data

### Error Boundaries
- Error boundaries stop one broken component from crashing the entire page
- The post feed has its own boundary so a single failed post 
  does not take down the whole feed
- Users see a friendly "Try Again" button instead of a blank screen

### Monitoring
- The /api/monitoring endpoint checks both the API and the database
- This gives a real picture of system health at any point in time
- Response time tracking helps identify slow database queries

### Key Decisions
- Errors are always logged even in production but debug logs are dev-only
- Each major section of the app has its own error boundary
- The monitoring endpoint is public so it can be pinged by uptime tools

## Challenges
- React error boundaries only work for client component errors, 
  not server-side errors — that is handled by app/error.tsx
- Balancing how much error detail to show users vs hiding 
  sensitive information