<?php

namespace App\Mail;

use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Mail\Mailable;
use Illuminate\Mail\Mailables\Attachment;
use Illuminate\Mail\Mailables\Content;
use Illuminate\Mail\Mailables\Envelope;
use Illuminate\Queue\SerializesModels;
use App\Models\Usuario;
use Illuminate\Support\Facades\URL;

class ConfirmaCorreo extends Mailable
{
    use Queueable, SerializesModels;

    /**
     * Create a new message instance.
     */
    public function __construct(public Usuario $usuario)
    {
        //
    }

    /**
     * Get the message envelope.
     */
    public function envelope(): Envelope
    {
        return new Envelope(
            subject: 'Confirma tu correo',
        );
    }

    /**
     * Get the message content definition.
     */
    public function content(): Content
    {
        $enlace = URL::temporarySignedRoute(
        'verificar.correo',
        now()->addHours(24),
        ['id' => $this->usuario->id]
        );

        return new Content(
        view: 'correos.confirma-correo',
        with: ['enlace' => $enlace],
        );
    }

    /**
     * Get the attachments for the message.
     *
     * @return array<int, Attachment>
     */
    public function attachments(): array
    {
        return [];
    }
}
