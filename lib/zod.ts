import { z } from "zod"

// Zod normally builds faster checks with eval, which the content security policy blocks.
z.config({ jitless: true })

export { z }
