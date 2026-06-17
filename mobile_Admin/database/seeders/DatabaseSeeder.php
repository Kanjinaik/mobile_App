<?php

namespace Database\Seeders;

use App\Models\Listing;
use App\Models\Package;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\File;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        $this->copySampleMedia();

        $admin = User::updateOrCreate(
            ['email' => 'admin@example.com'],
            [
                'name' => 'Admin',
                'contact' => '+10000000000',
                'is_admin' => true,
                'password' => Hash::make('password'),
            ]
        );

        $demo = User::updateOrCreate(
            ['email' => 'user@example.com'],
            [
                'name' => 'Demo User',
                'contact' => '+19998887777',
                'is_admin' => false,
                'password' => Hash::make('password'),
            ]
        );

        Package::firstOrCreate(['name' => 'Basic'], [
            'description' => '5 listings for 30 days',
            'price' => 9.99,
            'listing_limit' => 5,
            'duration_days' => 30,
            'is_active' => true,
        ]);

        Package::firstOrCreate(['name' => 'Pro'], [
            'description' => '50 listings for 90 days',
            'price' => 29.99,
            'listing_limit' => 50,
            'duration_days' => 90,
            'is_active' => true,
        ]);

        $samples = [
            ['type' => 'image', 'title' => '2 BHK Apartment', 'description' => 'Spacious 2 BHK in the city center with parking.', 'media_path' => 'samples/house1.jpg', 'location' => 'Bangalore', 'price' => 7500000],
            ['type' => 'image', 'title' => 'Modern Villa', 'description' => 'Luxury 4 BHK villa with garden and pool.', 'media_path' => 'samples/house2.jpg', 'location' => 'Hyderabad', 'price' => 25000000],
            ['type' => 'video', 'title' => 'Penthouse Tour', 'description' => 'Walkthrough of a premium penthouse.', 'media_path' => 'samples/tour1.mp4', 'location' => 'Mumbai', 'price' => 40000000],
        ];

        foreach ($samples as $sample) {
            Listing::firstOrCreate(
                ['title' => $sample['title']],
                $sample + [
                    'user_id' => $demo->id,
                    'contact' => $demo->contact,
                    'status' => 'approved',
                ]
            );
        }
    }

    private function copySampleMedia(): void
    {
        $source = database_path('seeders/sample_media');
        $dest = storage_path('app/public/samples');

        if (! File::isDirectory($source)) {
            return;
        }

        File::ensureDirectoryExists($dest);

        foreach (File::files($source) as $file) {
            File::copy($file->getRealPath(), $dest.'/'.$file->getFilename());
        }
    }
}
