<?php

namespace App\Observers;

use App\Models\Bahan;

class BahanObserver
{
    /**
     * Handle the Bahan "created" event.
     */
    public function created(Bahan $bahan): void
    {
        //
    }

    /**
     * Handle the Bahan "updated" event.
     */
    public function updated(Bahan $bahan): void
    {
        //
    }

    /**
     * Handle the Bahan "deleted" event.
     */
    public function deleted(Bahan $bahan): void
    {
        //
    }

    /**
     * Handle the Bahan "restored" event.
     */
    public function restored(Bahan $bahan): void
    {
        //
    }

    /**
     * Handle the Bahan "force deleted" event.
     */
    public function forceDeleted(Bahan $bahan): void
    {
        //
    }
}
