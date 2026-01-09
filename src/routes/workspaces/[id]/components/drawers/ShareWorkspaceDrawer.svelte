<script lang="ts">
	import * as Sheet from "$lib/components/ui/sheet";
	import { Button } from "$lib/components/ui/button";
	import { Input } from "$lib/components/ui/input";
	import { Label } from "$lib/components/ui/label";
	import { SelectField } from "$lib/components/ui/custom";
	import * as Avatar from "$lib/components/ui/avatar";
	import { Badge } from "$lib/components/ui/badge";
	import { Separator } from "$lib/components/ui/separator";
	import { Switch } from "$lib/components/ui/switch";
	import Share2Icon from "@lucide/svelte/icons/share-2";
	import LinkIcon from "@lucide/svelte/icons/link";
	import CopyIcon from "@lucide/svelte/icons/copy";
	import CheckIcon from "@lucide/svelte/icons/check";
	import MailIcon from "@lucide/svelte/icons/mail";
	import TrashIcon from "@lucide/svelte/icons/trash-2";
	import UsersIcon from "@lucide/svelte/icons/users";

	interface Props {
		open: boolean;
		onOpenChange: (open: boolean) => void;
		onInvite: (email: string, role: Role) => void;
		onUpdateRole: (memberId: string, role: Role) => void;
		onRemoveMember: (memberId: string) => void;
		workspaceName: string;
		members: WorkspaceMember[];
		currentUserId: string;
	}

	interface WorkspaceMember {
		id: string;
		name: string;
		email: string;
		avatar?: string;
		role: Role;
		joinedAt: string;
	}

	type Role = 'owner' | 'admin' | 'guest';

	let { 
		open = $bindable(), 
		onOpenChange, 
		onInvite, 
		onUpdateRole, 
		onRemoveMember, 
		workspaceName, 
		members, 
		currentUserId 
	}: Props = $props();

	let inviteEmail = $state('');
	let inviteRole = $state<Role>('guest');
	let isPublicLinkEnabled = $state(false);
	let isCopied = $state(false);
	let isInviting = $state(false);
	let emailError = $state('');

	const shareLink = `https://taskfyx.com/invite/workspace-${Math.random().toString(36).substr(2, 9)}`;

	const roleOptions = [
		{ value: 'owner', label: 'Owner', description: 'Full access and can delete workspace' },
		{ value: 'admin', label: 'Admin', description: 'Can manage members and settings' },
		{ value: 'guest', label: 'Guest', description: 'Can view and edit cards' },
	];

	function validateEmail(email: string): boolean {
		const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
		return emailRegex.test(email);
	}

	function handleInvite() {
		emailError = '';
		
		if (!inviteEmail.trim()) {
			emailError = 'Email is required';
			return;
		}
		
		if (!validateEmail(inviteEmail)) {
			emailError = 'Please enter a valid email address';
			return;
		}
		
		if (members.some(m => m.email === inviteEmail)) {
			emailError = 'This user is already a member';
			return;
		}

		isInviting = true;
		onInvite(inviteEmail, inviteRole);
		
		// Reset form
		setTimeout(() => {
			inviteEmail = '';
			inviteRole = 'guest';
			isInviting = false;
		}, 500);
	}

	async function copyLink() {
		try {
			await navigator.clipboard.writeText(shareLink);
			isCopied = true;
			setTimeout(() => {
				isCopied = false;
			}, 2000);
		} catch (err) {
			console.error('Failed to copy:', err);
		}
	}

	function getRoleBadgeVariant(role: Role): "default" | "secondary" | "outline" {
		switch (role) {
			case 'owner': return 'default';
			case 'admin': return 'secondary';
			case 'guest': return 'outline';
		}
	}

	const currentUserRole = $derived(members.find(m => m.id === currentUserId)?.role || 'guest');
	const canManageMembers = $derived(currentUserRole === 'owner' || currentUserRole === 'admin');
</script>

<Sheet.Root bind:open {onOpenChange}>
	<Sheet.Content side="right" class="w-full sm:max-w-md flex flex-col h-full">
		<Sheet.Header>
			<Sheet.Title>Share {workspaceName}</Sheet.Title>
			<Sheet.Description>
				Invite team members to collaborate on this workspace
			</Sheet.Description>
		</Sheet.Header>

		<div class="flex-1 overflow-y-auto p-4 space-y-4">
			{#if canManageMembers}
				<!-- Invite by Email -->
				<div class="space-y-4">
					<h3 class="text-sm font-medium flex items-center gap-2">
						<MailIcon class="h-4 w-4" />
						Invite by Email
					</h3>
					<div class="space-y-3">
						<div class="space-y-2">
							<Label for="invite-email">Email Address</Label>
							<Input
								id="invite-email"
								type="email"
								placeholder="colleague@company.com"
								bind:value={inviteEmail}
								disabled={isInviting}
								class={emailError ? 'border-destructive' : ''}
							/>
							{#if emailError}
								<p class="text-xs text-destructive">{emailError}</p>
							{/if}
						</div>
						
						<div class="flex gap-2">
							<SelectField
								items={roleOptions.filter(r => r.value !== 'owner')}
								bind:value={inviteRole}
								size="default"
								buttonClass="w-[140px]"
							/>
							
							<Button
								onclick={handleInvite}
								disabled={isInviting}
								class="flex-1"
							>
								{#if isInviting}
									<div class="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-background border-t-transparent"></div>
									Sending...
								{:else}
									Send Invite
								{/if}
							</Button>
						</div>
					</div>
				</div>

				<Separator />

				<!-- Public Link -->
				<div class="space-y-4">
					<div class="flex items-center justify-between">
						<div class="space-y-0.5">
							<h3 class="text-sm font-medium flex items-center gap-2">
								<LinkIcon class="h-4 w-4" />
								Public Link
							</h3>
							<p class="text-xs text-muted-foreground">
								Anyone with this link can join as a guest
							</p>
						</div>
						<Switch bind:checked={isPublicLinkEnabled} />
					</div>
					
					{#if isPublicLinkEnabled}
						<div class="flex gap-2">
							<Input
								value={shareLink}
								readonly
								class="text-xs"
							/>
							<Button
								variant="outline"
								size="icon"
								onclick={copyLink}
							>
								{#if isCopied}
									<CheckIcon class="h-4 w-4 text-green-500" />
								{:else}
									<CopyIcon class="h-4 w-4" />
								{/if}
							</Button>
						</div>
					{/if}
				</div>

				<Separator />
			{/if}

			<!-- Current Members -->
			<div class="space-y-4">
				<h3 class="text-sm font-medium flex items-center gap-2">
					<UsersIcon class="h-4 w-4" />
					Members ({members.length})
				</h3>
				
				<div class="space-y-2">
					{#each members as member}
						<div class="flex items-center justify-between p-3 rounded-lg border bg-muted/10">
							<div class="flex items-center gap-3">
								<Avatar.Root class="h-8 w-8">
									{#if member.avatar}
										<Avatar.Image src={member.avatar} alt={member.name} />
									{/if}
									<Avatar.Fallback class="text-xs">
										{member.name.split(' ').map(n => n[0]).join('')}
									</Avatar.Fallback>
								</Avatar.Root>
								
								<div>
									<div class="flex items-center gap-2">
										<p class="text-sm font-medium">{member.name}</p>
										{#if member.id === currentUserId}
											<Badge variant="outline" class="text-xs">You</Badge>
										{/if}
									</div>
									<p class="text-xs text-muted-foreground">{member.email}</p>
								</div>
							</div>
							
							<div class="flex items-center gap-2">
								{#if canManageMembers && member.role !== 'owner' && member.id !== currentUserId}
									<SelectField
										items={roleOptions.filter(r => r.value !== 'owner')}
										value={member.role}
										onValueChange={(value) => onUpdateRole(member.id, value as Role)}
										size="sm"
										buttonClass="h-8 w-[100px]"
									/>
									
									<Button
										variant="ghost"
										size="icon"
										class="h-8 w-8 text-destructive hover:text-destructive"
										onclick={() => onRemoveMember(member.id)}
									>
										<TrashIcon class="h-4 w-4" />
									</Button>
								{:else}
									<Badge variant={getRoleBadgeVariant(member.role)}>
										{member.role}
									</Badge>
								{/if}
							</div>
						</div>
					{/each}
				</div>
			</div>

			<!-- Role Descriptions -->
			<div class="rounded-lg border bg-muted/20 p-4">
				<h4 class="text-sm font-medium mb-3">Role Permissions</h4>
				<div class="space-y-2">
					{#each roleOptions as role}
						<div class="flex items-start gap-2">
							<Badge variant={getRoleBadgeVariant(role.value as Role)} class="mt-0.5">
								{role.label}
							</Badge>
							<p class="text-xs text-muted-foreground">{role.description}</p>
						</div>
					{/each}
				</div>
			</div>
		</div>

		<Sheet.Footer>
			<Button
				variant="outline"
				onclick={() => onOpenChange(false)}
			>
				Done
			</Button>
		</Sheet.Footer>
	</Sheet.Content>
</Sheet.Root>