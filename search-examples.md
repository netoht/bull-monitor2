## bull-monitor search

Let's take this job as an example:

```json
{
  "name": "my-job",
  "data": {
    "hello": {
      "to": "world"
    }
  },
  "opts": {
    "attempts": 2,
    "delay": 1000,
    "timestamp": 1764389399005,
    "backoff": {
      "type": "fixed",
      "delay": 2000
    }
  },
  "timestamp": 1764389399005,
  "processedOn": 1764389400000,
  "retriedOn": 1764389405000,
  "finishedOn": 1764389405000,
  "delay": 0,
  "priority": 0,
  "attemptsMade": 2,
  "failedReason": "Some reason",
  "stacktrace": [
    "Error: Some reason",
    "    at Job.process (somefile.js:10:15)"
  ],
  "returnValue": {
    "result": "success",
    "data": {
      "id": 123,
      "info": "some info"
    }
  }
}
```

To find a job by `data`, we can use this query:

```
data.*.hello.to="world"
```

By timestamp (UTC):

```
(timestamp >= $toMillis('2025-11-29T07:27:33.000Z')) and (timestamp <= $toMillis('2025-11-29T07:30:33.000Z'))
```

By name:

```
name="my-job"
```

One or more attempts:

```
opts.attempts >= 1
```

Put it all together:

```
data.*.hello.to="world" and name="my-job" or opts.attempts >= 1
```


