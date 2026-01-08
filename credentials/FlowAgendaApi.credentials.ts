import {
    ICredentialType,
    INodeProperties,
} from 'n8n-workflow';

export class FlowAgendaApi implements ICredentialType {
    name = 'flowAgendaApi';
    displayName = 'Flow Agenda API';
    documentationUrl = 'https://flowagenda.cloud/docs';
    properties: INodeProperties[] = [
        {
            displayName: 'API Key',
            name: 'apiKey',
            type: 'string',
            typeOptions: {
                password: true,
            },
            default: '',
            required: true,
            description: 'The API Key generated in the Flow Agenda Integrations dashboard',
        },
    ];
}
