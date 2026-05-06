const { createClient } = require('@supabase/supabase-js')

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
)

async function testBucket() {
  console.log('Testing Supabase Storage...')
  
  // Test 1: List buckets
  const { data: buckets, error: bucketsError } = await supabase.storage.listBuckets()
  console.log('Buckets:', buckets)
  
  // Test 2: Try to list files in attachments bucket
  const { data: files, error: filesError } = await supabase.storage
    .from('attachments')
    .list()
  
  if (filesError) {
    console.error('❌ Error:', filesError.message)
    
    if (filesError.message.includes('not found')) {
      console.log('\n🚨 Solution:')
      console.log('1. Go to Supabase Dashboard → Storage')
      console.log('2. Click "Create new bucket"')
      console.log('3. Name: attachments, Public: ON')
      console.log('4. Create bucket, then create policy for all operations')
    }
  } else {
    console.log('✅ Bucket exists! Files:', files)
  }
}

testBucket()