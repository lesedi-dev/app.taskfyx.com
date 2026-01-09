<script lang="ts">
	import * as Sheet from "$lib/components/ui/sheet";
	import { Button } from "$lib/components/ui/button";
	import { Label } from "$lib/components/ui/label";
	import { Badge } from "$lib/components/ui/badge";
	import { Separator } from "$lib/components/ui/separator";
	import { Switch } from "$lib/components/ui/switch";
	import WorkflowIcon from "@lucide/svelte/icons/workflow";
	import PlusIcon from "@lucide/svelte/icons/plus";
	import PlayIcon from "@lucide/svelte/icons/play";
	import PauseIcon from "@lucide/svelte/icons/pause";
	import TrashIcon from "@lucide/svelte/icons/trash-2";
	import SettingsIcon from "@lucide/svelte/icons/settings";
	import ZapIcon from "@lucide/svelte/icons/zap";
	import CalendarIcon from "@lucide/svelte/icons/calendar";
	import BellIcon from "@lucide/svelte/icons/bell";
	import MailIcon from "@lucide/svelte/icons/mail";
	import TagIcon from "@lucide/svelte/icons/tag";
	import UserPlusIcon from "@lucide/svelte/icons/user-plus";

	interface Props {
		open: boolean;
		onOpenChange: (open: boolean) => void;
		onCreateAutomation: () => void;
		onToggleAutomation: (id: string, enabled: boolean) => void;
		onDeleteAutomation: (id: string) => void;
		onEditAutomation: (id: string) => void;
		automations: Automation[];
	}

	interface Automation {
		id: string;
		name: string;
		description: string;
		trigger: AutomationTrigger;
		actions: AutomationAction[];
		enabled: boolean;
		lastRun?: string;
		runCount: number;
	}

	interface AutomationTrigger {
		type: 'card_created' | 'card_moved' | 'due_date_approaching' | 'member_added' | 'tag_added';
		config?: any;
	}

	interface AutomationAction {
		type: 'move_card' | 'assign_member' | 'add_tag' | 'send_notification' | 'send_email';
		config?: any;
	}

	let { 
		open = $bindable(), 
		onOpenChange, 
		onCreateAutomation,
		onToggleAutomation,
		onDeleteAutomation,
		onEditAutomation,
		automations
	}: Props = $props();

	const triggerIcons = {
		card_created: PlusIcon,
		card_moved: WorkflowIcon,
		due_date_approaching: CalendarIcon,
		member_added: UserPlusIcon,
		tag_added: TagIcon,
	};

	const actionIcons = {
		move_card: WorkflowIcon,
		assign_member: UserPlusIcon,
		add_tag: TagIcon,
		send_notification: BellIcon,
		send_email: MailIcon,
	};

	const automationTemplates = [
		{
			name: 'Auto-assign new cards',
			description: 'Automatically assign team members to new cards based on tags',
			trigger: 'card_created',
			icon: UserPlusIcon,
		},
		{
			name: 'Due date reminders',
			description: 'Send notifications when cards are due soon',
			trigger: 'due_date_approaching',
			icon: CalendarIcon,
		},
		{
			name: 'Move completed cards',
			description: 'Automatically move cards to Done when marked complete',
			trigger: 'card_moved',
			icon: WorkflowIcon,
		},
		{
			name: 'Tag-based workflows',
			description: 'Trigger actions when specific tags are added',
			trigger: 'tag_added',
			icon: TagIcon,
		},
	];

	function formatTriggerName(trigger: AutomationTrigger): string {
		switch (trigger.type) {
			case 'card_created': return 'When a card is created';
			case 'card_moved': return 'When a card is moved';
			case 'due_date_approaching': return 'When due date is approaching';
			case 'member_added': return 'When a member is added';
			case 'tag_added': return 'When a tag is added';
			default: return 'Unknown trigger';
		}
	}

	function formatActionName(action: AutomationAction): string {
		switch (action.type) {
			case 'move_card': return 'Move card to list';
			case 'assign_member': return 'Assign member';
			case 'add_tag': return 'Add tag';
			case 'send_notification': return 'Send notification';
			case 'send_email': return 'Send email';
			default: return 'Unknown action';
		}
	}

	function formatLastRun(date?: string): string {
		if (!date) return 'Never';
		const diff = Date.now() - new Date(date).getTime();
		const hours = Math.floor(diff / (1000 * 60 * 60));
		if (hours < 1) return 'Just now';
		if (hours < 24) return `${hours}h ago`;
		const days = Math.floor(hours / 24);
		if (days < 30) return `${days}d ago`;
		return new Date(date).toLocaleDateString();
	}
</script>

<Sheet.Root bind:open {onOpenChange}>
	<Sheet.Content side="right" class="w-full sm:max-w-md flex flex-col h-full">
		<Sheet.Header>
			<Sheet.Title>Automations</Sheet.Title>
			<Sheet.Description>
				Set up rules to automate repetitive tasks
			</Sheet.Description>
		</Sheet.Header>

		<div class="flex-1 overflow-y-auto p-4 space-y-4">
			{#if automations.length === 0}
				<!-- Empty State -->
				<div class="text-center py-12">
					<div class="mx-auto h-12 w-12 rounded-full bg-muted flex items-center justify-center mb-4">
						<WorkflowIcon class="h-6 w-6 text-muted-foreground" />
					</div>
					<h3 class="text-sm font-medium mb-2">No automations yet</h3>
					<p class="text-xs text-muted-foreground mb-6 max-w-[250px] mx-auto">
						Create automations to save time and ensure consistency across your workflow
					</p>
					<Button onclick={onCreateAutomation}>
						<PlusIcon class="mr-2 h-4 w-4" />
						Create First Automation
					</Button>
				</div>
			{:else}
				<!-- Automation List -->
				<div class="space-y-3">
					{#each automations as automation}
						{@const TriggerIcon = triggerIcons[automation.trigger.type] || ZapIcon}
						<div class="rounded-lg border p-4 space-y-3 {automation.enabled ? 'bg-background' : 'bg-muted/20'}">
							<div class="flex items-start justify-between">
								<div class="flex items-start gap-3 flex-1">
									<div class="h-8 w-8 rounded-lg bg-muted flex items-center justify-center flex-shrink-0">
										<TriggerIcon class="h-4 w-4 text-muted-foreground" />
									</div>
									<div class="flex-1 min-w-0">
										<div class="flex items-center gap-2 mb-1">
											<h4 class="text-sm font-medium">{automation.name}</h4>
											{#if !automation.enabled}
												<Badge variant="outline" class="text-xs">Paused</Badge>
											{/if}
										</div>
										<p class="text-xs text-muted-foreground">{automation.description}</p>
									</div>
								</div>
								<Switch
									checked={automation.enabled}
									onCheckedChange={(checked) => onToggleAutomation(automation.id, checked)}
								/>
							</div>

							<div class="space-y-2">
								<div class="flex items-center gap-2 text-xs">
									<Badge variant="secondary" class="gap-1">
										<ZapIcon class="h-3 w-3" />
										{formatTriggerName(automation.trigger)}
									</Badge>
								</div>
								
								<div class="flex flex-wrap gap-1">
									{#each automation.actions as action}
										{@const ActionIcon = actionIcons[action.type] || ZapIcon}
										<Badge variant="outline" class="gap-1 text-xs">
											<ActionIcon class="h-3 w-3" />
											{formatActionName(action)}
										</Badge>
									{/each}
								</div>
							</div>

							<div class="flex items-center justify-between pt-2 border-t">
								<div class="flex items-center gap-4 text-xs text-muted-foreground">
									<span>Last run: {formatLastRun(automation.lastRun)}</span>
									<span>{automation.runCount} runs</span>
								</div>
								
								<div class="flex items-center gap-1">
									<Button
										variant="ghost"
										size="icon"
										class="h-7 w-7"
										onclick={() => onEditAutomation(automation.id)}
									>
										<SettingsIcon class="h-3.5 w-3.5" />
									</Button>
									<Button
										variant="ghost"
										size="icon"
										class="h-7 w-7 text-destructive hover:text-destructive"
										onclick={() => onDeleteAutomation(automation.id)}
									>
										<TrashIcon class="h-3.5 w-3.5" />
									</Button>
								</div>
							</div>
						</div>
					{/each}
				</div>

				<Button onclick={onCreateAutomation} class="w-full">
					<PlusIcon class="mr-2 h-4 w-4" />
					Create New Automation
				</Button>
			{/if}

			<Separator />

			<!-- Templates -->
			<div class="space-y-3">
				<h3 class="text-sm font-medium">Popular Templates</h3>
				<div class="space-y-2">
					{#each automationTemplates as template}
						{@const Icon = template.icon}
						<button
							class="w-full text-left p-3 rounded-lg border hover:bg-muted/50 transition-colors"
							onclick={onCreateAutomation}
						>
							<div class="flex items-start gap-3">
								<div class="h-8 w-8 rounded-lg bg-muted flex items-center justify-center flex-shrink-0">
									<Icon class="h-4 w-4 text-muted-foreground" />
								</div>
								<div>
									<h4 class="text-sm font-medium">{template.name}</h4>
									<p class="text-xs text-muted-foreground">{template.description}</p>
								</div>
							</div>
						</button>
					{/each}
				</div>
			</div>

			<!-- Info Box -->
			<div class="rounded-lg border bg-muted/20 p-4">
				<h4 class="text-sm font-medium mb-2 flex items-center gap-2">
					<ZapIcon class="h-4 w-4" />
					Pro Tips
				</h4>
				<ul class="space-y-1 text-xs text-muted-foreground">
					<li>• Automations run in real-time as events occur</li>
					<li>• You can chain multiple actions together</li>
					<li>• Test automations before enabling them</li>
					<li>• Check automation history for debugging</li>
				</ul>
			</div>
		</div>

		<Sheet.Footer>
			<Button
				class="w-full"
				variant="outline"
				onclick={() => onOpenChange(false)}
			>
				Close
			</Button>
		</Sheet.Footer>
	</Sheet.Content>
</Sheet.Root>