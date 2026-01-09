<script lang="ts">
	import * as Sheet from "$lib/components/ui/sheet";
	import { Button } from "$lib/components/ui/button";
	import { Input } from "$lib/components/ui/input";
	import { Label } from "$lib/components/ui/label";
	import * as RadioGroup from "$lib/components/ui/radio-group";
	import { Separator } from "$lib/components/ui/separator";
	import PlusIcon from "@lucide/svelte/icons/plus";
	import RocketIcon from "@lucide/svelte/icons/rocket";
	import UsersIcon from "@lucide/svelte/icons/users";
	import BriefcaseIcon from "@lucide/svelte/icons/briefcase";
	import GraduationCapIcon from "@lucide/svelte/icons/graduation-cap";
	import HomeIcon from "@lucide/svelte/icons/home";

	interface Props {
		open: boolean;
		onOpenChange: (open: boolean) => void;
		onCreate: (workspace: WorkspaceData) => void;
	}

	interface WorkspaceData {
		name: string;
		description: string;
		template: string;
		inviteEmails: string[];
	}

	let { open = $bindable(), onOpenChange, onCreate }: Props = $props();

	let workspaceName = $state('');
	let workspaceDescription = $state('');
	let selectedTemplate = $state('blank');
	let inviteEmails = $state('');
	let isCreating = $state(false);
	let nameError = $state('');

	const templates = [
		{
			id: 'blank',
			name: 'Blank Workspace',
			description: 'Start from scratch with a clean slate',
			icon: RocketIcon,
			lists: ['To Do', 'In Progress', 'Done']
		},
		{
			id: 'project',
			name: 'Project Management',
			description: 'Track projects with predefined workflow',
			icon: BriefcaseIcon,
			lists: ['Backlog', 'To Do', 'In Progress', 'Review', 'Done']
		},
		{
			id: 'team',
			name: 'Team Collaboration',
			description: 'Perfect for team coordination',
			icon: UsersIcon,
			lists: ['Ideas', 'Discussion', 'In Progress', 'Completed', 'Archive']
		},
		{
			id: 'personal',
			name: 'Personal Tasks',
			description: 'Organize your personal life',
			icon: HomeIcon,
			lists: ['Today', 'This Week', 'This Month', 'Someday']
		},
		{
			id: 'education',
			name: 'Education',
			description: 'For courses and learning',
			icon: GraduationCapIcon,
			lists: ['To Study', 'Studying', 'Practice', 'Completed']
		}
	];

	function validateWorkspaceName(): boolean {
		nameError = '';
		
		if (!workspaceName.trim()) {
			nameError = 'Workspace name is required';
			return false;
		}
		
		if (workspaceName.length < 3) {
			nameError = 'Workspace name must be at least 3 characters';
			return false;
		}
		
		if (workspaceName.length > 50) {
			nameError = 'Workspace name must be less than 50 characters';
			return false;
		}
		
		return true;
	}

	function parseEmails(emailString: string): string[] {
		if (!emailString.trim()) return [];
		
		return emailString
			.split(/[,\s]+/)
			.map(email => email.trim())
			.filter(email => email.length > 0 && email.includes('@'));
	}

	function handleCreate() {
		if (!validateWorkspaceName()) return;
		
		isCreating = true;
		
		const workspace: WorkspaceData = {
			name: workspaceName.trim(),
			description: workspaceDescription.trim(),
			template: selectedTemplate,
			inviteEmails: parseEmails(inviteEmails)
		};
		
		onCreate(workspace);
		
		// Reset form
		setTimeout(() => {
			workspaceName = '';
			workspaceDescription = '';
			selectedTemplate = 'blank';
			inviteEmails = '';
			isCreating = false;
			onOpenChange(false);
		}, 500);
	}

	let selectedTemplateData = $derived(templates.find(t => t.id === selectedTemplate));
</script>

<Sheet.Root bind:open {onOpenChange}>
	<Sheet.Content side="right" class="w-full sm:max-w-md flex flex-col h-full">
		<Sheet.Header>
			<Sheet.Title>Create New Workspace</Sheet.Title>
			<Sheet.Description>
				Set up a new workspace for your team or project
			</Sheet.Description>
		</Sheet.Header>

		<div class="flex-1 overflow-y-auto p-4 space-y-4">
			<!-- Workspace Details -->
			<div class="space-y-4">
				<div class="space-y-2">
					<Label for="workspace-name">Workspace Name</Label>
					<Input
						id="workspace-name"
						placeholder="e.g., Marketing Team"
						bind:value={workspaceName}
						disabled={isCreating}
						class={nameError ? 'border-destructive' : ''}
						autofocus
					/>
					{#if nameError}
						<p class="text-xs text-destructive">{nameError}</p>
					{/if}
				</div>
				
				<div class="space-y-2">
					<Label for="workspace-description">Description (Optional)</Label>
					<Input
						id="workspace-description"
						placeholder="What's this workspace for?"
						bind:value={workspaceDescription}
						disabled={isCreating}
					/>
				</div>
			</div>

			<Separator />

			<!-- Template Selection -->
			<div class="space-y-3">
				<Label>Choose a Template</Label>
				<div class="space-y-2">
					{#each templates as template}
						{@const Icon = template.icon}
						<button
							type="button"
							class="w-full flex items-start space-x-3 rounded-lg border p-3 cursor-pointer hover:bg-muted/50 transition-colors text-left {selectedTemplate === template.id ? 'border-primary bg-muted/30' : ''}"
							onclick={() => selectedTemplate = template.id}
						>
							<div class="flex h-10 w-10 items-center justify-center rounded-lg bg-muted flex-shrink-0">
								<Icon class="h-5 w-5 text-muted-foreground" />
							</div>
							<div class="flex-1">
								<div class="font-medium text-sm">{template.name}</div>
								<p class="text-xs text-muted-foreground">{template.description}</p>
							</div>
						</button>
					{/each}
				</div>
			</div>

			<!-- Template Preview -->
			{#if selectedTemplateData}
				<div class="rounded-lg border bg-muted/20 p-4">
					<h4 class="text-sm font-medium mb-2">Template Lists</h4>
					<div class="flex flex-wrap gap-2">
						{#each selectedTemplateData.lists as list}
							<div class="inline-flex items-center gap-1 text-xs px-2 py-1 rounded-md bg-background border">
								<div class="w-2 h-2 rounded-full bg-primary"></div>
								{list}
							</div>
						{/each}
					</div>
				</div>
			{/if}

			<Separator />

			<!-- Invite Members -->
			<div class="space-y-2">
				<Label for="invite-emails">Invite Team Members (Optional)</Label>
				<Input
					id="invite-emails"
					placeholder="email1@example.com, email2@example.com"
					bind:value={inviteEmails}
					disabled={isCreating}
				/>
				<p class="text-xs text-muted-foreground">
					Separate multiple emails with commas
				</p>
			</div>

			<!-- Summary -->
			<div class="rounded-lg border bg-muted/20 p-4">
				<h4 class="text-sm font-medium mb-2">Workspace Summary</h4>
				<div class="space-y-1 text-xs text-muted-foreground">
					<p>Name: {workspaceName || 'Not set'}</p>
					<p>Template: {selectedTemplateData?.name}</p>
					{#if parseEmails(inviteEmails).length > 0}
						<p>Inviting: {parseEmails(inviteEmails).length} member(s)</p>
					{/if}
				</div>
			</div>
		</div>

		<Sheet.Footer>
			<Button
				class="flex-1"
				variant="outline"
				onclick={() => onOpenChange(false)}
				disabled={isCreating}
			>
				Cancel
			</Button>
			<Button
				class="flex-1"
				onclick={handleCreate}
				disabled={!workspaceName.trim() || isCreating}
			>
				{#if isCreating}
					<div class="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-background border-t-transparent"></div>
					Creating...
				{:else}
					<PlusIcon class="mr-2 h-4 w-4" />
					Create Workspace
				{/if}
			</Button>
		</Sheet.Footer>
	</Sheet.Content>
</Sheet.Root>