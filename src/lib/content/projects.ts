/**
 * Studio projects. Intentionally empty: nothing has been announced yet.
 *
 * Add an entry only when there is something real to point at. Every field is shown publicly,
 * so never fill one with a guess. See README → "Adding a project".
 */

export type ProjectStatus = 'In development' | 'Preview' | 'Available' | 'Archived';

export type Project = {
	slug: string;
	name: string;
	/** One plain sentence: what the tool does. */
	summary: string;
	status: ProjectStatus;
	/** e.g. "Desktop · macOS, Windows, Linux". Omit if undecided. */
	platforms?: string;
	/** SPDX identifier or plain name, only once chosen. */
	licence?: string;
	/** Where the user's data lives, in plain words. */
	dataLocation?: string;
	/** Public source repository, only once it exists. */
	sourceUrl?: string;
	/** Download or try URL, only once it works. */
	url?: string;
};

export const projects: Project[] = [];
