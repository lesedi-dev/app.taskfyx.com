<script lang="ts">
	import * as Sheet from "$lib/components/ui/sheet";
	import { Button } from "$lib/components/ui/button";
	import { Input } from "$lib/components/ui/input";
	import { Badge } from "$lib/components/ui/badge";
	import { Separator } from "$lib/components/ui/separator";
	import { Switch } from "$lib/components/ui/switch";
	import PlugIcon from "@lucide/svelte/icons/plug";
	import SearchIcon from "@lucide/svelte/icons/search";
	import CheckCircleIcon from "@lucide/svelte/icons/check-circle";
	import AlertCircleIcon from "@lucide/svelte/icons/alert-circle";
	import ExternalLinkIcon from "@lucide/svelte/icons/external-link";
	import SettingsIcon from "@lucide/svelte/icons/settings";
	import TrashIcon from "@lucide/svelte/icons/trash-2";

	interface Props {
		open: boolean;
		onOpenChange: (open: boolean) => void;
		onConnect: (integrationId: string) => void;
		onDisconnect: (integrationId: string) => void;
		onConfigure: (integrationId: string) => void;
		connectedIntegrations: ConnectedIntegration[];
	}

	interface Integration {
		id: string;
		name: string;
		description: string;
		icon: string;
		category: 'communication' | 'development' | 'productivity' | 'analytics';
		features: string[];
	}

	interface ConnectedIntegration {
		id: string;
		integrationId: string;
		status: 'connected' | 'error';
		connectedAt: string;
		lastSync?: string;
		config?: any;
	}

	let { 
		open = $bindable(), 
		onOpenChange, 
		onConnect,
		onDisconnect,
		onConfigure,
		connectedIntegrations
	}: Props = $props();

	let searchQuery = $state('');
	let selectedCategory = $state<string | null>(null);

	const integrations: Integration[] = [
		{
			id: 'slack',
			name: 'Slack',
			description: 'Get notifications and updates in your Slack channels',
			icon: '💬',
			category: 'communication',
			features: ['Real-time notifications', 'Card updates', 'Comments sync']
		},
		{
			id: 'github',
			name: 'GitHub',
			description: 'Link pull requests and issues to cards',
			icon: '🐙',
			category: 'development',
			features: ['PR status tracking', 'Issue linking', 'Commit references']
		},
		{
			id: 'google-drive',
			name: 'Google Drive',
			description: 'Attach files from Google Drive to cards',
			icon: '📁',
			category: 'productivity',
			features: ['File attachments', 'Document preview', 'Shared folders']
		},
		{
			id: 'jira',
			name: 'Jira',
			description: 'Sync Jira issues with TaskFyx cards',
			icon: '🔷',
			category: 'development',
			features: ['Two-way sync', 'Status mapping', 'Custom fields']
		},
		{
			id: 'figma',
			name: 'Figma',
			description: 'Embed Figma designs in cards',
			icon: '🎨',
			category: 'development',
			features: ['Design embeds', 'Version tracking', 'Comments sync']
		},
		{
			id: 'calendar',
			name: 'Google Calendar',
			description: 'Sync due dates with your calendar',
			icon: '📅',
			category: 'productivity',
			features: ['Due date sync', 'Event creation', 'Reminders']
		},
		{
			id: 'zapier',
			name: 'Zapier',
			description: 'Connect with 5000+ apps',
			icon: '⚡',
			category: 'productivity',
			features: ['Custom workflows', 'Multi-app automation', 'No-code setup']
		},
		{
			id: 'analytics',
			name: 'Analytics',
			description: 'Track workspace productivity metrics',
			icon: '📊',
			category: 'analytics',
			features: ['Performance dashboards', 'Team insights', 'Custom reports']
		},
	];

	const categories = [
		{ value: 'communication', label: 'Communication', count: 1 },
		{ value: 'development', label: 'Development', count: 3 },
		{ value: 'productivity', label: 'Productivity', count: 3 },
		{ value: 'analytics', label: 'Analytics', count: 1 },
	];

	function isConnected(integrationId: string): boolean {
		return connectedIntegrations.some(ci => ci.integrationId === integrationId);
	}

	function getConnectionStatus(integrationId: string): ConnectedIntegration | undefined {
		return connectedIntegrations.find(ci => ci.integrationId === integrationId);
	}

	function formatDate(date: string): string {
		return new Date(date).toLocaleDateString();
	}

	const filteredIntegrations = $derived(integrations.filter(integration => {
		const matchesSearch = searchQuery === '' || 
			integration.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
			integration.description.toLowerCase().includes(searchQuery.toLowerCase());
		
		const matchesCategory = !selectedCategory || integration.category === selectedCategory;
		
		return matchesSearch && matchesCategory;
	}));

	const connectedCount = $derived(connectedIntegrations.length);
</script>

<Sheet.Root bind:open {onOpenChange}>
	<Sheet.Content side="right" class="w-full sm:max-w-md flex flex-col h-full">
		<Sheet.Header>
			<Sheet.Title>Integrations</Sheet.Title>
			<Sheet.Description>
				Connect your favorite tools to enhance your workflow
			</Sheet.Description>
		</Sheet.Header>

		<div class="flex-1 overflow-y-auto p-4 space-y-4">
			<!-- Search and Filter -->
			<div class="space-y-3">
				<div class="relative">
					<SearchIcon class="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
					<Input
						type="search"
						placeholder="Search integrations..."
						class="pl-9"
						bind:value={searchQuery}
					/>
				</div>
				
				<div class="flex gap-2 flex-wrap">
					<Button
						variant={selectedCategory === null ? 'default' : 'outline'}
						size="sm"
						onclick={() => selectedCategory = null}
					>
						All ({integrations.length})
					</Button>
					{#each categories as category}
						<Button
							variant={selectedCategory === category.value ? 'default' : 'outline'}
							size="sm"
							onclick={() => selectedCategory = category.value}
						>
							{category.label} ({category.count})
						</Button>
					{/each}
				</div>
			</div>

			<!-- Connected Summary -->
			{#if connectedCount > 0}
				<div class="rounded-lg border bg-muted/20 p-3">
					<p class="text-sm">
						<span class="font-medium">{connectedCount}</span> integration{connectedCount !== 1 ? 's' : ''} connected
					</p>
				</div>
			{/if}

			<!-- Integration List -->
			<div class="space-y-3">
				{#each filteredIntegrations as integration}
					{@const connection = getConnectionStatus(integration.id)}
					{@const connected = isConnected(integration.id)}
					
					<div class="rounded-lg border p-4 space-y-3 {connected ? 'bg-muted/10' : ''}">
						<div class="flex items-start justify-between">
							<div class="flex items-start gap-3 flex-1">
								<div class="text-2xl">{integration.icon}</div>
								<div class="flex-1">
									<div class="flex items-center gap-2 mb-1">
										<h4 class="text-sm font-medium">{integration.name}</h4>
										{#if connected}
											{#if connection?.status === 'connected'}
												<Badge variant="default" class="gap-1">
													<CheckCircleIcon class="h-3 w-3" />
													Connected
												</Badge>
											{:else}
												<Badge variant="destructive" class="gap-1">
													<AlertCircleIcon class="h-3 w-3" />
													Error
												</Badge>
											{/if}
										{/if}
									</div>
									<p class="text-xs text-muted-foreground">{integration.description}</p>
								</div>
							</div>
						</div>

						{#if connected && connection}
							<div class="flex items-center justify-between text-xs text-muted-foreground border-t pt-3">
								<span>Connected {formatDate(connection.connectedAt)}</span>
								<div class="flex items-center gap-1">
									<Button
										variant="ghost"
										size="icon"
										class="h-7 w-7"
										onclick={() => onConfigure(integration.id)}
									>
										<SettingsIcon class="h-3.5 w-3.5" />
									</Button>
									<Button
										variant="ghost"
										size="icon"
										class="h-7 w-7 text-destructive hover:text-destructive"
										onclick={() => onDisconnect(integration.id)}
									>
										<TrashIcon class="h-3.5 w-3.5" />
									</Button>
								</div>
							</div>
						{:else}
							<div class="flex flex-wrap gap-1 text-xs">
								{#each integration.features as feature}
									<Badge variant="outline" class="text-xs">{feature}</Badge>
								{/each}
							</div>
							
							<Button
								size="sm"
								class="w-full"
								onclick={() => onConnect(integration.id)}
							>
								<PlugIcon class="mr-2 h-3.5 w-3.5" />
								Connect
							</Button>
						{/if}
					</div>
				{/each}
			</div>

			{#if filteredIntegrations.length === 0}
				<div class="text-center py-8">
					<p class="text-sm text-muted-foreground">No integrations found</p>
				</div>
			{/if}

			<Separator />

			<!-- Request Integration -->
			<div class="rounded-lg border border-dashed p-4 text-center">
				<h4 class="text-sm font-medium mb-2">Can't find what you need?</h4>
				<p class="text-xs text-muted-foreground mb-3">
					Let us know which integration you'd like to see
				</p>
				<Button variant="outline" size="sm" class="gap-1">
					Request Integration
					<ExternalLinkIcon class="h-3 w-3" />
				</Button>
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