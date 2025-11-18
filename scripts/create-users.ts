#!/usr/bin/env tsx
/**
 * Create test users for the dashboard
 * Run: npm run create-users
 */

// Load environment variables
import { config } from 'dotenv'
import { resolve } from 'path'
import { dirname } from 'path'
import { fileURLToPath } from 'url'

// Get __dirname equivalent for ES modules
const __filename = fileURLToPath(import.meta.url)
const __dirname = dirname(__filename)
config({ path: resolve(__dirname, '../.env.local') })

import { createServerClient } from '../lib/supabase'

const supabase = createServerClient()

const users = [
  {
    email: 'admin@dashboard.com',
    password: 'admin123',
    role: 'admin' as const,
  },
  {
    email: 'analyst@dashboard.com',
    password: 'analyst123',
    role: 'analyst' as const,
  },
  {
    email: 'john.doe@example.com',
    password: 'password123',
    role: 'analyst' as const,
  },
  {
    email: 'jane.smith@example.com',
    password: 'password123',
    role: 'analyst' as const,
  },
]

async function createUsers() {
  console.log('🔐 Creating users...\n')

  for (const user of users) {
    try {
      // Check if user already exists
      const { data: usersList } = await supabase.auth.admin.listUsers()
      const existingUser = usersList?.users.find(u => u.email === user.email)

      if (existingUser) {
        console.log(`✓ User ${user.email} already exists`)
        // Update profile role
        await supabase.from('user_profiles').upsert(
          {
            id: existingUser.id,
            email: user.email,
            role: user.role,
          },
          { onConflict: 'id' }
        )
        continue
      }

      // Create new user
      const { data: newUser, error: createError } = await supabase.auth.admin.createUser({
        email: user.email,
        password: user.password,
        email_confirm: true,
      })

      if (createError) {
        console.error(`❌ Error creating ${user.email}:`, createError.message)
        continue
      }

      if (newUser.user) {
        // Create user profile
        const { error: profileError } = await supabase.from('user_profiles').insert({
          id: newUser.user.id,
          email: user.email,
          role: user.role,
        })

        if (profileError) {
          console.error(`❌ Error creating profile for ${user.email}:`, profileError.message)
        } else {
          console.log(`✓ Created ${user.email} (${user.role})`)
        }
      }
    } catch (error) {
      console.error(`❌ Error processing ${user.email}:`, error)
    }
  }

  console.log('\n✅ User creation complete!\n')
  console.log('📋 Login Credentials:')
  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━')
  console.log('👑 Admin:')
  console.log('   Email: admin@dashboard.com')
  console.log('   Password: admin123')
  console.log('\n👤 Analysts:')
  console.log('   Email: analyst@dashboard.com')
  console.log('   Password: analyst123')
  console.log('\n   Email: john.doe@example.com')
  console.log('   Password: password123')
  console.log('\n   Email: jane.smith@example.com')
  console.log('   Password: password123')
  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n')
}

createUsers()
  .then(() => process.exit(0))
  .catch(error => {
    console.error('Fatal error:', error)
    process.exit(1)
  })

