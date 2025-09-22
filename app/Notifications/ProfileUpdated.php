<?php

namespace App\Notifications;

use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Notifications\Messages\MailMessage;
use Illuminate\Notifications\Notification;
use Illuminate\Contracts\Broadcasting\ShouldBroadcast;

class ProfileUpdated extends Notification implements ShouldBroadcast
{
    public $message;

    public function __construct($message)
    {
        $this->message = $message;
    }

    /**
     * Get the channels the notification should broadcast on.
     *
     * @return \Illuminate\Broadcasting\Channel|array
     */
    public function broadcastOn()
    {
        // You can modify the channel name according to your needs
        return new Channel('profile.' . $this->message['user_id']);
    }

    /**
     * The data to broadcast with the notification.
     *
     * @return array
     */
    public function broadcastWith()
    {
        return [
            'message' => $this->message['text'],
        ];
    }
}
