import {
    INodeType,
    INodeTypeDescription,
} from 'n8n-workflow';

export class FlowAgenda implements INodeType {
    description: INodeTypeDescription = {
        displayName: 'Flow Agenda',
        name: 'flowAgenda',
        icon: 'file:flowagenda.svg',
        group: ['transform'],
        version: 1,
        subtitle: '={{$parameter["operation"] + ": " + $parameter["resource"]}}',
        description: 'Interact with Flow Agenda API',
        defaults: {
            name: 'Flow Agenda',
        },
        inputs: ['main'],
        outputs: ['main', 'ai_tool'],
        credentials: [
            {
                name: 'flowAgendaApi',
                required: true,
            },
        ],
        requestDefaults: {
            baseURL: 'https://drvhmmhpwhimvfkggbfi.supabase.co/functions/v1',
            headers: {
                Accept: 'application/json',
                'Content-Type': 'application/json',
                Authorization: '={{\"Bearer \" + $credentials.apiKey}}',
            },
        },
        properties: [
            {
                displayName: 'Resource',
                name: 'resource',
                type: 'options',
                noDataExpression: true,
                options: [
                    {
                        name: 'Professional',
                        value: 'professional',
                    },
                    {
                        name: 'Availability',
                        value: 'availability',
                    },
                    {
                        name: 'Booking',
                        value: 'booking',
                    },
                    {
                        name: 'Payment',
                        value: 'payment',
                    },
                ],
                default: 'professional',
            },
            // ----------------------------------
            //         Operations
            // ----------------------------------
            {
                displayName: 'Operation',
                name: 'operation',
                type: 'options',
                noDataExpression: true,
                displayOptions: {
                    show: {
                        resource: [
                            'professional',
                        ],
                    },
                },
                options: [
                    {
                        name: 'Get All',
                        value: 'getAll',
                        action: 'Get all professionals',
                        description: 'Get all professionals, their IDs, and their specific booking links (booking_url). Call this whenever someone wants to book or see available professionals.',
                        routing: {
                            request: {
                                method: 'POST',
                                url: '/list-professionals-api',
                            },
                        },
                    },
                ],
                default: 'getAll',
            },
            {
                displayName: 'Operation',
                name: 'operation',
                type: 'options',
                noDataExpression: true,
                displayOptions: {
                    show: {
                        resource: [
                            'availability',
                        ],
                    },
                },
                options: [
                    {
                        name: 'Get',
                        value: 'get',
                        action: 'Get availability for a professional',
                        description: 'Check available time slots for a specific professional on a given date',
                        routing: {
                            request: {
                                method: 'POST',
                                url: '/get-availability',
                            },
                        },
                    },
                ],
                default: 'get',
            },
            {
                displayName: 'Operation',
                name: 'operation',
                type: 'options',
                noDataExpression: true,
                displayOptions: {
                    show: {
                        resource: [
                            'booking',
                        ],
                    },
                },
                options: [
                    {
                        name: 'Create',
                        value: 'create',
                        action: 'Create a booking',
                        description: 'Create a new appointment booking for a client with a professional at a specific time',
                        routing: {
                            request: {
                                method: 'POST',
                                url: '/create-appointment-api',
                            },
                        },
                    },
                ],
                default: 'create',
            },
            {
                displayName: 'Operation',
                name: 'operation',
                type: 'options',
                noDataExpression: true,
                displayOptions: {
                    show: {
                        resource: [
                            'payment',
                        ],
                    },
                },
                options: [
                    {
                        name: 'Create Payment Link',
                        value: 'createPayment',
                        action: 'Create payment link with Mercado Pago',
                        description: 'Create an appointment with payment requirement (Mercado Pago)',
                        routing: {
                            request: {
                                method: 'POST',
                                url: '/mercadopago-payment',
                            },
                        },
                    },
                    {
                        name: 'Confirm Payment',
                        value: 'confirmPayment',
                        action: 'Confirm a payment manually',
                        description: 'Manually confirm payment status for an appointment',
                        routing: {
                            request: {
                                method: 'POST',
                                url: '/confirm-payment',
                            },
                        },
                    },
                ],
                default: 'createPayment',
            },

            // ----------------------------------
            //         Fields for Availability
            // ----------------------------------
            {
                displayName: 'Professional ID',
                name: 'professionalId',
                type: 'string',
                required: true,
                displayOptions: {
                    show: {
                        resource: ['availability'],
                        operation: ['get'],
                    },
                },
                default: '',
                description: 'The unique identifier of the professional to check availability for',
                routing: {
                    send: {
                        type: 'body',
                        property: 'professional_id',
                    },
                },
            },
            {
                displayName: 'Date',
                name: 'date',
                type: 'dateTime',
                required: true,
                displayOptions: {
                    show: {
                        resource: ['availability'],
                        operation: ['get'],
                    },
                },
                default: '',
                description: 'The date to check availability for (ISO 8601 format)',
                routing: {
                    send: {
                        type: 'body',
                        property: 'date',
                    },
                },
            },

            // ----------------------------------
            //         Fields for Booking
            // ----------------------------------
            {
                displayName: 'Date',
                name: 'date',
                type: 'dateTime',
                required: false,
                displayOptions: {
                    show: {
                        resource: ['booking'],
                        operation: ['create'],
                    },
                },
                default: '',
                description: 'The date for the appointment (optional if the Time already includes it)',
                routing: {
                    send: {
                        type: 'body',
                        property: 'date',
                    },
                },
            },
            {
                displayName: 'Professional ID',
                name: 'professionalId',
                type: 'string',
                required: true,
                displayOptions: {
                    show: {
                        resource: ['booking'],
                        operation: ['create'],
                    },
                },
                default: '',
                description: 'The unique identifier of the professional for the booking',
                routing: {
                    send: {
                        type: 'body',
                        property: 'professional_id',
                    },
                },
            },
            {
                displayName: 'Client Name',
                name: 'clientName',
                type: 'string',
                required: true,
                displayOptions: {
                    show: {
                        resource: ['booking'],
                        operation: ['create'],
                    },
                },
                default: '',
                description: 'The full name of the client making the booking',
                routing: {
                    send: {
                        type: 'body',
                        property: 'client_name',
                    },
                },
            },
            {
                displayName: 'Scheduled At',
                name: 'scheduledAt',
                type: 'dateTime',
                required: true,
                displayOptions: {
                    show: {
                        resource: ['booking'],
                        operation: ['create'],
                    },
                },
                default: '',
                description: 'The date and time for the appointment (ISO 8601 format)',
                routing: {
                    send: {
                        type: 'body',
                        property: 'scheduled_at',
                    },
                },
            },
            {
                displayName: 'Additional Fields',
                name: 'additionalFields',
                type: 'collection',
                placeholder: 'Add Field',
                default: {},
                displayOptions: {
                    show: {
                        resource: ['booking'],
                        operation: ['create'],
                    },
                },
                options: [
                    {
                        displayName: 'Client Phone',
                        name: 'client_phone',
                        type: 'string',
                        default: '',
                        description: 'The phone number of the client (optional)',
                        routing: {
                            send: {
                                type: 'body',
                                property: 'client_phone',
                            },
                        },
                    },
                ],
            },

            // ----------------------------------
            //         Fields for Payment
            // ----------------------------------
            {
                displayName: 'Booking Link ID',
                name: 'bookingLinkId',
                type: 'string',
                required: true,
                displayOptions: {
                    show: {
                        resource: ['payment'],
                        operation: ['createPayment'],
                    },
                },
                default: '',
                description: 'The unique identifier of the booking link',
                routing: {
                    send: {
                        type: 'body',
                        property: 'booking_link_id',
                    },
                },
            },
            {
                displayName: 'Client Name',
                name: 'clientName',
                type: 'string',
                required: true,
                displayOptions: {
                    show: {
                        resource: ['payment'],
                        operation: ['createPayment'],
                    },
                },
                default: '',
                description: 'The full name of the client making the payment',
                routing: {
                    send: {
                        type: 'body',
                        property: 'client_name',
                    },
                },
            },
            {
                displayName: 'Client Email',
                name: 'clientEmail',
                type: 'string',
                required: true,
                displayOptions: {
                    show: {
                        resource: ['payment'],
                        operation: ['createPayment'],
                    },
                },
                default: '',
                description: 'The email address of the client',
                routing: {
                    send: {
                        type: 'body',
                        property: 'client_email',
                    },
                },
            },
            {
                displayName: 'Scheduled At',
                name: 'scheduledAt',
                type: 'dateTime',
                required: true,
                displayOptions: {
                    show: {
                        resource: ['payment'],
                        operation: ['createPayment'],
                    },
                },
                default: '',
                description: 'The date and time for the appointment (ISO 8601 format)',
                routing: {
                    send: {
                        type: 'body',
                        property: 'scheduled_at',
                    },
                },
            },
            {
                displayName: 'Amount',
                name: 'unitPrice',
                type: 'number',
                required: true,
                displayOptions: {
                    show: {
                        resource: ['payment'],
                        operation: ['createPayment'],
                    },
                },
                default: 0,
                description: 'The price of the appointment in ARS',
                routing: {
                    send: {
                        type: 'body',
                        property: 'unit_price',
                    },
                },
            },
            {
                displayName: 'Back URL',
                name: 'backUrl',
                type: 'string',
                required: true,
                displayOptions: {
                    show: {
                        resource: ['payment'],
                        operation: ['createPayment'],
                    },
                },
                default: '',
                description: 'URL to redirect after payment (success/failure)',
                routing: {
                    send: {
                        type: 'body',
                        property: 'back_url',
                    },
                },
            },
            {
                displayName: 'Payment Additional Fields',
                name: 'paymentAdditionalFields',
                type: 'collection',
                placeholder: 'Add Field',
                default: {},
                displayOptions: {
                    show: {
                        resource: ['payment'],
                        operation: ['createPayment'],
                    },
                },
                options: [
                    {
                        displayName: 'Client Phone',
                        name: 'client_phone',
                        type: 'string',
                        default: '',
                        description: 'The phone number of the client',
                        routing: {
                            send: {
                                type: 'body',
                                property: 'client_phone',
                            },
                        },
                    },
                    {
                        displayName: 'Title',
                        name: 'title',
                        type: 'string',
                        default: '',
                        description: 'Custom title for the payment',
                        routing: {
                            send: {
                                type: 'body',
                                property: 'title',
                            },
                        },
                    },
                    {
                        displayName: 'Description',
                        name: 'description',
                        type: 'string',
                        default: '',
                        description: 'Description of the appointment/service',
                        routing: {
                            send: {
                                type: 'body',
                                property: 'description',
                            },
                        },
                    },
                    {
                        displayName: 'Turn Code',
                        name: 'turn_code',
                        type: 'string',
                        default: '',
                        description: 'Optional turn code for the appointment',
                        routing: {
                            send: {
                                type: 'body',
                                property: 'turn_code',
                            },
                        },
                    },
                ],
            },
            {
                displayName: 'Appointment ID',
                name: 'appointmentId',
                type: 'string',
                required: true,
                displayOptions: {
                    show: {
                        resource: ['payment'],
                        operation: ['confirmPayment'],
                    },
                },
                default: '',
                description: 'The ID of the appointment to confirm payment for',
                routing: {
                    send: {
                        type: 'body',
                        property: 'appointment_id',
                    },
                },
            },
            {
                displayName: 'Collection Status',
                name: 'collectionStatus',
                type: 'options',
                required: true,
                displayOptions: {
                    show: {
                        resource: ['payment'],
                        operation: ['confirmPayment'],
                    },
                },
                options: [
                    {
                        name: 'Approved',
                        value: 'approved',
                    },
                    {
                        name: 'Pending',
                        value: 'pending',
                    },
                    {
                        name: 'Rejected',
                        value: 'rejected',
                    },
                ],
                default: 'approved',
                description: 'The payment collection status',
                routing: {
                    send: {
                        type: 'body',
                        property: 'collection_status',
                    },
                },
            },
            {
                displayName: 'Payment ID',
                name: 'paymentId',
                type: 'string',
                required: false,
                displayOptions: {
                    show: {
                        resource: ['payment'],
                        operation: ['confirmPayment'],
                    },
                },
                default: '',
                description: 'The Mercado Pago payment ID (optional)',
                routing: {
                    send: {
                        type: 'body',
                        property: 'payment_id',
                    },
                },
            },
        ],
    };
}
