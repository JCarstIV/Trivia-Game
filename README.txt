To begin the game, open "Home.html".

From there, all .html files are accessible in one way or another.

Each time you select Begin, the quiz shuffles 10 unique questions out of 30, starts with three lives, and tracks your elapsed time. When the quiz ends, it shows the time taken to complete the quiz and submits it to the database through the host's POST /save endpoint. The quiz must be served from a host that provides this endpoint; opening Home.html directly will not save times.