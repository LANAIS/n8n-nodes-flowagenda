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
        outputs: ['main'],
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
                Authorization: '="Bearer " + $credentials.apiKey',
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
                        routing: {
                            request: {
                                method: 'GET',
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
                        routing: {
                            send: {
                                type: 'body',
                                property: 'client_phone',
                            },
                        },
                    },
                ],
            },
        ],
    };
}
