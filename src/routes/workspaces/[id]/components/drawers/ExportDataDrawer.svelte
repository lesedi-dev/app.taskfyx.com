<script lang="ts">
	import * as Sheet from "$lib/components/ui/sheet";
	import { Button } from "$lib/components/ui/button";
	import { Label } from "$lib/components/ui/label";
	import * as RadioGroup from "$lib/components/ui/radio-group";
	import { SelectField } from "$lib/components/ui/custom";
	import { Separator } from "$lib/components/ui/separator";
	import { Switch } from "$lib/components/ui/switch";
	import DownloadIcon from "@lucide/svelte/icons/download";
	import FileJsonIcon from "@lucide/svelte/icons/file-json";
	import FileSpreadsheetIcon from "@lucide/svelte/icons/file-spreadsheet";
	import FileTextIcon from "@lucide/svelte/icons/file-text";

	interface Props {
		open: boolean;
		onOpenChange: (open: boolean) => void;
		onExport: (options: ExportOptions) => void;
		lists: Array<{ id: string; name: string }>;
		members: Array<{ id: string; name: string }>;
		tags: Array<{ id: string; name: string }>;
		totalCards: number;
	}

	interface ExportOptions {
		format: 'csv' | 'json' | 'pdf';
		dateRange: 'all' | 'today' | 'week' | 'month' | 'custom';
		includeLists: string[];
		includeMembers: string[];
		includeTags: string[];
		includeAttachments: boolean;
		includeComments: boolean;
		includeActivity: boolean;
	}

	let { open = $bindable(), onOpenChange, onExport, lists, members, tags, totalCards }: Props = $props();

	let exportFormat = $state<'csv' | 'json' | 'pdf'>('csv');
	let dateRange = $state('all');
	let selectedLists = $state<string[]>(lists.map(l => l.id));
	let selectedMembers = $state<string[]>(members.map(m => m.id));
	let selectedTags = $state<string[]>(tags.map(t => t.id));
	let includeAttachments = $state(false);
	let includeComments = $state(true);
	let includeActivity = $state(false);
	let isExporting = $state(false);

	const formats = [
		{ value: 'csv', label: 'CSV', icon: FileSpreadsheetIcon, description: 'Spreadsheet compatible' },
		{ value: 'json', label: 'JSON', icon: FileJsonIcon, description: 'Developer friendly' },
		{ value: 'pdf', label: 'PDF', icon: FileTextIcon, description: 'Print ready' },
	];

	function handleExport() {
		isExporting = true;
		
		const options: ExportOptions = {
			format: exportFormat,
			dateRange,
			includeLists: selectedLists,
			includeMembers: selectedMembers,
			includeTags: selectedTags,
			includeAttachments,
			includeComments,
			includeActivity
		};

		onExport(options);
		
		// Simulate export process
		setTimeout(() => {
			isExporting = false;
			onOpenChange(false);
		}, 1000);
	}

	function toggleAllLists() {
		if (selectedLists.length === lists.length) {
			selectedLists = [];
		} else {
			selectedLists = lists.map(l => l.id);
		}
	}

	function toggleAllMembers() {
		if (selectedMembers.length === members.length) {
			selectedMembers = [];
		} else {
			selectedMembers = members.map(m => m.id);
		}
	}

	function toggleAllTags() {
		if (selectedTags.length === tags.length) {
			selectedTags = [];
		} else {
			selectedTags = tags.map(t => t.id);
		}
	}

	const estimatedSize = $derived(() => {
		const baseSize = totalCards * 0.5; // KB per card
		const multiplier = exportFormat === 'pdf' ? 2 : exportFormat === 'json' ? 1.5 : 1;
		const attachmentSize = includeAttachments ? totalCards * 2 : 0;
		return Math.round((baseSize * multiplier + attachmentSize) / 1024 * 10) / 10; // MB
	});
</script>

<Sheet.Root bind:open {onOpenChange}>
	<Sheet.Content side="right" class="w-full sm:max-w-md flex flex-col h-full">
		<Sheet.Header>
			<Sheet.Title>Export Data</Sheet.Title>
			<Sheet.Description>
				Download your workspace data in your preferred format
			</Sheet.Description>
		</Sheet.Header>

		<div class="flex-1 overflow-y-auto p-4 space-y-4">
			<!-- Format Selection -->
			<div class="space-y-3">
				<Label>Export Format</Label>
				<RadioGroup.Root bind:value={exportFormat}>
					<div class="grid gap-3">
						{#each formats as format}
							{@const Icon = format.icon}
							<label class="flex items-center space-x-3 rounded-lg border p-3 cursor-pointer hover:bg-muted/50 {exportFormat === format.value ? 'border-primary bg-muted/30' : ''}">
								<RadioGroup.Item value={format.value} />
								<Icon class="h-5 w-5 text-muted-foreground" />
								<div class="flex-1">
									<div class="font-medium">{format.label}</div>
									<div class="text-xs text-muted-foreground">{format.description}</div>
								</div>
							</label>
						{/each}
					</div>
				</RadioGroup.Root>
			</div>

			<Separator />

			<!-- Date Range -->
			<div class="space-y-2">
				<Label for="date-range">Date Range</Label>
				<SelectField
					id="date-range"
					items={[
						{ value: 'all', label: 'All Time' },
						{ value: 'today', label: 'Today' },
						{ value: 'week', label: 'This Week' },
						{ value: 'month', label: 'This Month' },
						{ value: 'custom', label: 'Custom Range' }
					]}
					bind:value={dateRange}
					size="default"
					buttonClass="w-full"
				/>
			</div>

			<Separator />

			<!-- Filters -->
			<div class="space-y-4">
				<div class="space-y-2">
					<div class="flex items-center justify-between">
						<Label>Lists ({selectedLists.length}/{lists.length})</Label>
						<Button variant="ghost" size="sm" onclick={toggleAllLists}>
							{selectedLists.length === lists.length ? 'Deselect All' : 'Select All'}
						</Button>
					</div>
					<div class="space-y-2 max-h-32 overflow-y-auto border rounded-md p-2">
						{#each lists as list}
							<label class="flex items-center space-x-2 text-sm">
								<input
									type="checkbox"
									checked={selectedLists.includes(list.id)}
									onchange={(e) => {
										if (e.currentTarget.checked) {
											selectedLists = [...selectedLists, list.id];
										} else {
											selectedLists = selectedLists.filter(id => id !== list.id);
										}
									}}
									class="rounded border-muted-foreground/25"
								/>
								<span>{list.name}</span>
							</label>
						{/each}
					</div>
				</div>

				<div class="space-y-2">
					<div class="flex items-center justify-between">
						<Label>Members ({selectedMembers.length}/{members.length})</Label>
						<Button variant="ghost" size="sm" onclick={toggleAllMembers}>
							{selectedMembers.length === members.length ? 'Deselect All' : 'Select All'}
						</Button>
					</div>
					<div class="space-y-2 max-h-32 overflow-y-auto border rounded-md p-2">
						{#each members as member}
							<label class="flex items-center space-x-2 text-sm">
								<input
									type="checkbox"
									checked={selectedMembers.includes(member.id)}
									onchange={(e) => {
										if (e.currentTarget.checked) {
											selectedMembers = [...selectedMembers, member.id];
										} else {
											selectedMembers = selectedMembers.filter(id => id !== member.id);
										}
									}}
									class="rounded border-muted-foreground/25"
								/>
								<span>{member.name}</span>
							</label>
						{/each}
					</div>
				</div>

				<div class="space-y-2">
					<div class="flex items-center justify-between">
						<Label>Tags ({selectedTags.length}/{tags.length})</Label>
						<Button variant="ghost" size="sm" onclick={toggleAllTags}>
							{selectedTags.length === tags.length ? 'Deselect All' : 'Select All'}
						</Button>
					</div>
					<div class="space-y-2 max-h-32 overflow-y-auto border rounded-md p-2">
						{#each tags as tag}
							<label class="flex items-center space-x-2 text-sm">
								<input
									type="checkbox"
									checked={selectedTags.includes(tag.id)}
									onchange={(e) => {
										if (e.currentTarget.checked) {
											selectedTags = [...selectedTags, tag.id];
										} else {
											selectedTags = selectedTags.filter(id => id !== tag.id);
										}
									}}
									class="rounded border-muted-foreground/25"
								/>
								<span>{tag.name}</span>
							</label>
						{/each}
					</div>
				</div>
			</div>

			<Separator />

			<!-- Additional Options -->
			<div class="space-y-4">
				<h4 class="text-sm font-medium">Include in Export</h4>
				<div class="space-y-3">
					<div class="flex items-center justify-between">
						<Label for="include-attachments" class="text-sm font-normal">Attachments</Label>
						<Switch id="include-attachments" bind:checked={includeAttachments} />
					</div>
					<div class="flex items-center justify-between">
						<Label for="include-comments" class="text-sm font-normal">Comments</Label>
						<Switch id="include-comments" bind:checked={includeComments} />
					</div>
					<div class="flex items-center justify-between">
						<Label for="include-activity" class="text-sm font-normal">Activity History</Label>
						<Switch id="include-activity" bind:checked={includeActivity} />
					</div>
				</div>
			</div>

			<!-- Export Summary -->
			<div class="rounded-lg border bg-muted/20 p-4">
				<h4 class="text-sm font-medium mb-2">Export Summary</h4>
				<div class="space-y-1 text-xs text-muted-foreground">
					<p>Format: {formats.find(f => f.value === exportFormat)?.label}</p>
					<p>Estimated size: ~{estimatedSize()} MB</p>
					<p>Cards to export: {totalCards}</p>
				</div>
			</div>
		</div>

		<Sheet.Footer>
			<Button
				class="flex-1"
				variant="outline"
				onclick={() => onOpenChange(false)}
				disabled={isExporting}
			>
				Cancel
			</Button>
			<Button
				class="flex-1"
				onclick={handleExport}
				disabled={isExporting || (selectedLists.length === 0 && selectedMembers.length === 0 && selectedTags.length === 0)}
			>
				{#if isExporting}
					<div class="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-background border-t-transparent"></div>
					Exporting...
				{:else}
					<DownloadIcon class="mr-2 h-4 w-4" />
					Export Data
				{/if}
			</Button>
		</Sheet.Footer>
	</Sheet.Content>
</Sheet.Root>