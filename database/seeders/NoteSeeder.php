<?php

namespace Database\Seeders;

use App\Models\Note;
use Illuminate\Database\Seeder;

class NoteSeeder extends Seeder
{
    /**
     * Seed the notes used by the Inertia examples.
     */
    public function run(): void
    {
        Note::factory()->count(60)->create();
    }
}
