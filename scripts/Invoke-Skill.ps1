<#
.SYNOPSIS
PowerShell runner for standalone skill repository pro-linkedin-profile-portfolio-opt.
#>
[CmdletBinding()]
param(
    [ValidateSet('Info', 'Checklist', 'Template', 'Validate', 'InstallLocal')]
    [string]$Mode = 'Info',
    [string]$Path = '',
    [string]$TargetDir = '.agents/skills/pro-linkedin-profile-portfolio-opt'
)

$ErrorActionPreference = 'Stop'
$SkillId = '477'
$SkillSlug = 'pro-linkedin-profile-portfolio-opt'
$RepoUrl = 'https://github.com/vbc-official/pro-linkedin-profile-portfolio-opt.git'

$RequiredInputs = @(
    @{ Field = 'Current Profile & Portfolio URLs/Text'; Detail = 'Existing LinkedIn headline, About section, Experience entries, and portfolio site copy or project list.' },
    @{ Field = 'Primary Goal & Target Audience'; Detail = 'Objective (e.g., full-time Senior Backend roles, fractional CTO clients, SaaS consulting) and ideal reader.' },
    @{ Field = 'Top 3-5 Flagship Projects'; Detail = 'Details on key shipped projects, problem solved, technical/creative stack, and measurable results.' },
    @{ Field = 'Proof & Credibility Assets'; Detail = 'Awards, open-source metrics, client testimonials, publications, or speaking appearances.' }
)
$Checklist = @(
    '3 headline options tailored to recruiter SEO and human positioning.',
    'Ready-to-paste LinkedIn About section and updated Experience descriptions.',
    '3 structured portfolio case study outlines with clear outcomes and visuals.',
    'Featured section plan, Skills priority list, and recommendation request templates.'
)

switch ($Mode) {
    'Info' {
        [PSCustomObject]@{
            Id = $SkillId
            Slug = $SkillSlug
            Title = 'Optimizing LinkedIn Profiles and Developer/Creator Portfolios'
            Category = 'Career, Productivity & Creator'
            RequiredInputs = $RequiredInputs.Count
            ChecklistItems = $Checklist.Count
            CloneCommand = "git clone $RepoUrl $TargetDir"
        } | Format-List
    }
    'Checklist' {
        for ($i = 0; $i -lt $Checklist.Count; $i++) {
            Write-Output ("{0}. [ ] {1}" -f ($i + 1), $Checklist[$i])
        }
    }
    'Template' {
        $outPath = if ($Path) { $Path } else { "$SkillSlug-input.json" }
        $tpl = [ordered]@{}
        foreach ($item in $RequiredInputs) { $tpl[$item.Field] = '' }
        $tpl | ConvertTo-Json -Depth 4 | Set-Content -Path $outPath -Encoding UTF8
        Write-Output "Created template at $outPath"
    }
    'Validate' {
        if (-not $Path -or -not (Test-Path $Path)) { throw "Provide an existing JSON file via -Path." }
        $payload = Get-Content -Path $Path -Raw -Encoding UTF8 | ConvertFrom-Json
        $missing = @()
        $present = @()
        foreach ($item in $RequiredInputs) {
            $f = $item.Field
            $val = $payload.$f
            if ($null -eq $val -or [string]::IsNullOrWhiteSpace([string]$val)) { $missing += $f } else { $present += $f }
        }
        [PSCustomObject]@{ Skill = $SkillSlug; Ready = ($missing.Count -eq 0); Present = $present; Missing = $missing } | ConvertTo-Json -Depth 4
        if ($missing.Count -gt 0) { exit 2 }
    }
    'InstallLocal' {
        git clone $RepoUrl $TargetDir
    }
}
