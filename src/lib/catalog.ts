import catalog from '../../templates.json';
export type InvitationSummary = {
 id: number; title: string; path: string; description: string; status: string; image?: string;
};
export const target = catalog.target;
export const completedTemplates: InvitationSummary[] = catalog.templates.filter(template => template.status === 'complete');
