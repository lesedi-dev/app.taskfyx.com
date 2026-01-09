<script lang="ts">
	import * as Avatar from "$lib/components/ui/avatar";
	import * as Tooltip from "$lib/components/ui/tooltip";
	
	interface Member {
		id: string;
		name: string;
		avatar?: string;
		[key: string]: any;
	}
	
	interface Props {
		members: Member[];
		max?: number;
		size?: "xs" | "sm" | "md" | "lg";
		class?: string;
		showTooltip?: boolean;
	}
	
	let {
		members,
		max = 4,
		size = "sm",
		class: className = "",
		showTooltip = false
	}: Props = $props();
	
	const sizeClasses = {
		xs: "h-6 w-6",
		sm: "h-8 w-8",
		md: "h-10 w-10",
		lg: "h-12 w-12"
	};
	
	const fontSizeClasses = {
		xs: "text-xs",
		sm: "text-xs",
		md: "text-sm",
		lg: "text-base"
	};
	
	// Color palette for consistent avatar backgrounds
	const colorPalette = [
		'bg-red-500',
		'bg-orange-500',
		'bg-amber-500',
		'bg-yellow-500',
		'bg-lime-500',
		'bg-green-500',
		'bg-emerald-500',
		'bg-teal-500',
		'bg-cyan-500',
		'bg-sky-500',
		'bg-blue-500',
		'bg-indigo-500',
		'bg-violet-500',
		'bg-purple-500',
		'bg-fuchsia-500',
		'bg-pink-500',
		'bg-rose-500'
	];
	
	const displayMembers = $derived(members.slice(0, max));
	const remainingMembers = $derived(members.slice(max));
	const remainingCount = $derived(Math.max(0, members.length - max));
	
	function getInitials(name: string): string {
		return name.split(' ').map(n => n[0]).join('').toUpperCase();
	}
	
	// Generate consistent color based on member ID
	function getMemberColor(member: Member): string {
		const hash = member.id.split('').reduce((acc, char) => {
			return char.charCodeAt(0) + ((acc << 5) - acc);
		}, 0);
		return colorPalette[Math.abs(hash) % colorPalette.length];
	}
</script>

<div class="flex flex-row-reverse justify-end {className}">
	{#if remainingCount > 0}
		<Tooltip.Root>
			<Tooltip.Trigger>
				<div 
					class="{sizeClasses[size]} rounded-full bg-muted border-2 border-background flex items-center justify-center {fontSizeClasses[size]} hover:z-10 transition-transform hover:scale-105 cursor-pointer -mr-2"
				>
					+{remainingCount}
				</div>
			</Tooltip.Trigger>
			<Tooltip.Content class="p-3">
				<div class="grid grid-cols-4 gap-2 max-w-[280px]">
					{#each remainingMembers as member}
						<div class="flex flex-col items-center gap-1">
							<Avatar.Root class="h-10 w-10 border-2 border-background">
								{#if member.avatar}
									<Avatar.Image src={member.avatar} alt={member.name} />
								{/if}
								<Avatar.Fallback class="text-xs text-white {getMemberColor(member)}">
									{getInitials(member.name)}
								</Avatar.Fallback>
							</Avatar.Root>
							<span class="text-xs text-center line-clamp-1">{member.name}</span>
						</div>
				{/each}
				</div>
			</Tooltip.Content>
		</Tooltip.Root>
	{/if}
	
	{#each displayMembers.reverse() as member, index}
		<Avatar.Root 
			class="{sizeClasses[size]} border-2 border-background hover:z-10 transition-transform hover:scale-105 {index > 0 ? '-mr-2' : ''}"
			style="z-index: {displayMembers.length - index};"
			title={showTooltip ? member.name : undefined}
		>
			{#if member.avatar}
				<Avatar.Image src={member.avatar} alt={member.name} />
			{/if}
			<Avatar.Fallback class="{fontSizeClasses[size]} text-white {getMemberColor(member)}">
				{getInitials(member.name)}
			</Avatar.Fallback>
		</Avatar.Root>
	{/each}
</div>