import { Injectable } from '@nestjs/common';
import {createClient} from '@supabase/supabase-js';

@Injectable()
export class SupabaseService {
  supabase = createClient(
    'https://fmopcopzwhdkypgwrbtm.supabase.co',
    'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImZtb3Bjb3B6d2hka3lwZ3dyYnRtIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTU0ODM4NTUsImV4cCI6MjA3MTA1OTg1NX0.ghn9Tmd39zJZVfHyEYfZUOJ1UWdOToAQwQslkny6N80')

  getSupabase() {
    return this.supabase;
  }
}
