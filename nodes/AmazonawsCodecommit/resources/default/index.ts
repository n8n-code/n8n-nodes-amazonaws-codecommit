import type { INodeProperties } from 'n8n-workflow';

export const defaultDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					]
				}
			},
			"options": [
				{
					"name": "Associate Approval Rule Template With Repository",
					"value": "Associate Approval Rule Template With Repository",
					"action": "Associate Approval Rule Template With Repository",
					"description": "Creates an association between an approval rule template and a specified repository. Then, the next time a pull request is created in the repository where the destination reference (if specified) matches the destination reference (branch) for the pull request, an approval rule that matches the template conditions is automatically created for that pull request. If no destination references are specified in the template, an approval rule that matches the template contents is created for all pull requests in that repository.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=CodeCommit_20150413.AssociateApprovalRuleTemplateWithRepository"
						}
					}
				},
				{
					"name": "Batch Associate Approval Rule Template With Repositories",
					"value": "Batch Associate Approval Rule Template With Repositories",
					"action": "Batch Associate Approval Rule Template With Repositories",
					"description": "Creates an association between an approval rule template and one or more specified repositories. ",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=CodeCommit_20150413.BatchAssociateApprovalRuleTemplateWithRepositories"
						}
					}
				},
				{
					"name": "Batch Describe Merge Conflicts",
					"value": "Batch Describe Merge Conflicts",
					"action": "Batch Describe Merge Conflicts",
					"description": "Returns information about one or more merge conflicts in the attempted merge of two commit specifiers using the squash or three-way merge strategy.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=CodeCommit_20150413.BatchDescribeMergeConflicts"
						}
					}
				},
				{
					"name": "Batch Disassociate Approval Rule Template From Repositories",
					"value": "Batch Disassociate Approval Rule Template From Repositories",
					"action": "Batch Disassociate Approval Rule Template From Repositories",
					"description": "Removes the association between an approval rule template and one or more specified repositories. ",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=CodeCommit_20150413.BatchDisassociateApprovalRuleTemplateFromRepositories"
						}
					}
				},
				{
					"name": "Batch Get Commits",
					"value": "Batch Get Commits",
					"action": "Batch Get Commits",
					"description": "Returns information about the contents of one or more commits in a repository.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=CodeCommit_20150413.BatchGetCommits"
						}
					}
				},
				{
					"name": "Batch Get Repositories",
					"value": "Batch Get Repositories",
					"action": "Batch Get Repositories",
					"description": "<p>Returns information about one or more repositories.</p> <note> <p>The description field for a repository accepts all HTML characters and all valid Unicode characters. Applications that do not HTML-encode the description and display it in a webpage can expose users to potentially malicious code. Make sure that you HTML-encode the description field in any application that uses this API to display the repository description on a webpage.</p> </note>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=CodeCommit_20150413.BatchGetRepositories"
						}
					}
				},
				{
					"name": "Create Approval Rule Template",
					"value": "Create Approval Rule Template",
					"action": "Create Approval Rule Template",
					"description": "Creates a template for approval rules that can then be associated with one or more repositories in your AWS account. When you associate a template with a repository, AWS CodeCommit creates an approval rule that matches the conditions of the template for all pull requests that meet the conditions of the template. For more information, see <a>AssociateApprovalRuleTemplateWithRepository</a>.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=CodeCommit_20150413.CreateApprovalRuleTemplate"
						}
					}
				},
				{
					"name": "Create Branch",
					"value": "Create Branch",
					"action": "Create Branch",
					"description": "<p>Creates a branch in a repository and points the branch to a commit.</p> <note> <p>Calling the create branch operation does not set a repository's default branch. To do this, call the update default branch operation.</p> </note>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=CodeCommit_20150413.CreateBranch"
						}
					}
				},
				{
					"name": "Create Commit",
					"value": "Create Commit",
					"action": "Create Commit",
					"description": "Creates a commit for a repository on the tip of a specified branch.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=CodeCommit_20150413.CreateCommit"
						}
					}
				},
				{
					"name": "Create Pull Request",
					"value": "Create Pull Request",
					"action": "Create Pull Request",
					"description": "Creates a pull request in the specified repository.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=CodeCommit_20150413.CreatePullRequest"
						}
					}
				},
				{
					"name": "Create Pull Request Approval Rule",
					"value": "Create Pull Request Approval Rule",
					"action": "Create Pull Request Approval Rule",
					"description": "Creates an approval rule for a pull request.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=CodeCommit_20150413.CreatePullRequestApprovalRule"
						}
					}
				},
				{
					"name": "Create Repository",
					"value": "Create Repository",
					"action": "Create Repository",
					"description": "Creates a new, empty repository.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=CodeCommit_20150413.CreateRepository"
						}
					}
				},
				{
					"name": "Create Unreferenced Merge Commit",
					"value": "Create Unreferenced Merge Commit",
					"action": "Create Unreferenced Merge Commit",
					"description": "<p>Creates an unreferenced commit that represents the result of merging two branches using a specified merge strategy. This can help you determine the outcome of a potential merge. This API cannot be used with the fast-forward merge strategy because that strategy does not create a merge commit.</p> <note> <p>This unreferenced merge commit can only be accessed using the GetCommit API or through git commands such as git fetch. To retrieve this commit, you must specify its commit ID or otherwise reference it.</p> </note>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=CodeCommit_20150413.CreateUnreferencedMergeCommit"
						}
					}
				},
				{
					"name": "Delete Approval Rule Template",
					"value": "Delete Approval Rule Template",
					"action": "Delete Approval Rule Template",
					"description": "Deletes a specified approval rule template. Deleting a template does not remove approval rules on pull requests already created with the template.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=CodeCommit_20150413.DeleteApprovalRuleTemplate"
						}
					}
				},
				{
					"name": "Delete Branch",
					"value": "Delete Branch",
					"action": "Delete Branch",
					"description": "Deletes a branch from a repository, unless that branch is the default branch for the repository. ",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=CodeCommit_20150413.DeleteBranch"
						}
					}
				},
				{
					"name": "Delete Comment Content",
					"value": "Delete Comment Content",
					"action": "Delete Comment Content",
					"description": "Deletes the content of a comment made on a change, file, or commit in a repository.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=CodeCommit_20150413.DeleteCommentContent"
						}
					}
				},
				{
					"name": "Delete File",
					"value": "Delete File",
					"action": "Delete File",
					"description": "Deletes a specified file from a specified branch. A commit is created on the branch that contains the revision. The file still exists in the commits earlier to the commit that contains the deletion.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=CodeCommit_20150413.DeleteFile"
						}
					}
				},
				{
					"name": "Delete Pull Request Approval Rule",
					"value": "Delete Pull Request Approval Rule",
					"action": "Delete Pull Request Approval Rule",
					"description": "Deletes an approval rule from a specified pull request. Approval rules can be deleted from a pull request only if the pull request is open, and if the approval rule was created specifically for a pull request and not generated from an approval rule template associated with the repository where the pull request was created. You cannot delete an approval rule from a merged or closed pull request.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=CodeCommit_20150413.DeletePullRequestApprovalRule"
						}
					}
				},
				{
					"name": "Delete Repository",
					"value": "Delete Repository",
					"action": "Delete Repository",
					"description": "<p>Deletes a repository. If a specified repository was already deleted, a null repository ID is returned.</p> <important> <p>Deleting a repository also deletes all associated objects and metadata. After a repository is deleted, all future push calls to the deleted repository fail.</p> </important>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=CodeCommit_20150413.DeleteRepository"
						}
					}
				},
				{
					"name": "Describe Merge Conflicts",
					"value": "Describe Merge Conflicts",
					"action": "Describe Merge Conflicts",
					"description": "Returns information about one or more merge conflicts in the attempted merge of two commit specifiers using the squash or three-way merge strategy. If the merge option for the attempted merge is specified as FAST_FORWARD_MERGE, an exception is thrown.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=CodeCommit_20150413.DescribeMergeConflicts"
						}
					}
				},
				{
					"name": "Describe Pull Request Events",
					"value": "Describe Pull Request Events",
					"action": "Describe Pull Request Events",
					"description": "Returns information about one or more pull request events.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=CodeCommit_20150413.DescribePullRequestEvents"
						}
					}
				},
				{
					"name": "Disassociate Approval Rule Template From Repository",
					"value": "Disassociate Approval Rule Template From Repository",
					"action": "Disassociate Approval Rule Template From Repository",
					"description": "Removes the association between a template and a repository so that approval rules based on the template are not automatically created when pull requests are created in the specified repository. This does not delete any approval rules previously created for pull requests through the template association.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=CodeCommit_20150413.DisassociateApprovalRuleTemplateFromRepository"
						}
					}
				},
				{
					"name": "Evaluate Pull Request Approval Rules",
					"value": "Evaluate Pull Request Approval Rules",
					"action": "Evaluate Pull Request Approval Rules",
					"description": "Evaluates whether a pull request has met all the conditions specified in its associated approval rules.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=CodeCommit_20150413.EvaluatePullRequestApprovalRules"
						}
					}
				},
				{
					"name": "Get Approval Rule Template",
					"value": "Get Approval Rule Template",
					"action": "Get Approval Rule Template",
					"description": "Returns information about a specified approval rule template.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=CodeCommit_20150413.GetApprovalRuleTemplate"
						}
					}
				},
				{
					"name": "Get Blob",
					"value": "Get Blob",
					"action": "Get Blob",
					"description": "Returns the base-64 encoded content of an individual blob in a repository.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=CodeCommit_20150413.GetBlob"
						}
					}
				},
				{
					"name": "Get Branch",
					"value": "Get Branch",
					"action": "Get Branch",
					"description": "Returns information about a repository branch, including its name and the last commit ID.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=CodeCommit_20150413.GetBranch"
						}
					}
				},
				{
					"name": "Get Comment",
					"value": "Get Comment",
					"action": "Get Comment",
					"description": "<p>Returns the content of a comment made on a change, file, or commit in a repository. </p> <note> <p>Reaction counts might include numbers from user identities who were deleted after the reaction was made. For a count of reactions from active identities, use GetCommentReactions.</p> </note>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=CodeCommit_20150413.GetComment"
						}
					}
				},
				{
					"name": "Get Comment Reactions",
					"value": "Get Comment Reactions",
					"action": "Get Comment Reactions",
					"description": "Returns information about reactions to a specified comment ID. Reactions from users who have been deleted will not be included in the count.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=CodeCommit_20150413.GetCommentReactions"
						}
					}
				},
				{
					"name": "Get Comments For Compared Commit",
					"value": "Get Comments For Compared Commit",
					"action": "Get Comments For Compared Commit",
					"description": "<p>Returns information about comments made on the comparison between two commits.</p> <note> <p>Reaction counts might include numbers from user identities who were deleted after the reaction was made. For a count of reactions from active identities, use GetCommentReactions.</p> </note>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=CodeCommit_20150413.GetCommentsForComparedCommit"
						}
					}
				},
				{
					"name": "Get Comments For Pull Request",
					"value": "Get Comments For Pull Request",
					"action": "Get Comments For Pull Request",
					"description": "<p>Returns comments made on a pull request.</p> <note> <p>Reaction counts might include numbers from user identities who were deleted after the reaction was made. For a count of reactions from active identities, use GetCommentReactions.</p> </note>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=CodeCommit_20150413.GetCommentsForPullRequest"
						}
					}
				},
				{
					"name": "Get Commit",
					"value": "Get Commit",
					"action": "Get Commit",
					"description": "Returns information about a commit, including commit message and committer information.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=CodeCommit_20150413.GetCommit"
						}
					}
				},
				{
					"name": "Get Differences",
					"value": "Get Differences",
					"action": "Get Differences",
					"description": "Returns information about the differences in a valid commit specifier (such as a branch, tag, HEAD, commit ID, or other fully qualified reference). Results can be limited to a specified path.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=CodeCommit_20150413.GetDifferences"
						}
					}
				},
				{
					"name": "Get File",
					"value": "Get File",
					"action": "Get File",
					"description": "Returns the base-64 encoded contents of a specified file and its metadata.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=CodeCommit_20150413.GetFile"
						}
					}
				},
				{
					"name": "Get Folder",
					"value": "Get Folder",
					"action": "Get Folder",
					"description": "Returns the contents of a specified folder in a repository.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=CodeCommit_20150413.GetFolder"
						}
					}
				},
				{
					"name": "Get Merge Commit",
					"value": "Get Merge Commit",
					"action": "Get Merge Commit",
					"description": "Returns information about a specified merge commit.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=CodeCommit_20150413.GetMergeCommit"
						}
					}
				},
				{
					"name": "Get Merge Conflicts",
					"value": "Get Merge Conflicts",
					"action": "Get Merge Conflicts",
					"description": "Returns information about merge conflicts between the before and after commit IDs for a pull request in a repository.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=CodeCommit_20150413.GetMergeConflicts"
						}
					}
				},
				{
					"name": "Get Merge Options",
					"value": "Get Merge Options",
					"action": "Get Merge Options",
					"description": "Returns information about the merge options available for merging two specified branches. For details about why a merge option is not available, use GetMergeConflicts or DescribeMergeConflicts.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=CodeCommit_20150413.GetMergeOptions"
						}
					}
				},
				{
					"name": "Get Pull Request",
					"value": "Get Pull Request",
					"action": "Get Pull Request",
					"description": "Gets information about a pull request in a specified repository.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=CodeCommit_20150413.GetPullRequest"
						}
					}
				},
				{
					"name": "Get Pull Request Approval States",
					"value": "Get Pull Request Approval States",
					"action": "Get Pull Request Approval States",
					"description": "Gets information about the approval states for a specified pull request. Approval states only apply to pull requests that have one or more approval rules applied to them.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=CodeCommit_20150413.GetPullRequestApprovalStates"
						}
					}
				},
				{
					"name": "Get Pull Request Override State",
					"value": "Get Pull Request Override State",
					"action": "Get Pull Request Override State",
					"description": "Returns information about whether approval rules have been set aside (overridden) for a pull request, and if so, the Amazon Resource Name (ARN) of the user or identity that overrode the rules and their requirements for the pull request.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=CodeCommit_20150413.GetPullRequestOverrideState"
						}
					}
				},
				{
					"name": "Get Repository",
					"value": "Get Repository",
					"action": "Get Repository",
					"description": "<p>Returns information about a repository.</p> <note> <p>The description field for a repository accepts all HTML characters and all valid Unicode characters. Applications that do not HTML-encode the description and display it in a webpage can expose users to potentially malicious code. Make sure that you HTML-encode the description field in any application that uses this API to display the repository description on a webpage.</p> </note>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=CodeCommit_20150413.GetRepository"
						}
					}
				},
				{
					"name": "Get Repository Triggers",
					"value": "Get Repository Triggers",
					"action": "Get Repository Triggers",
					"description": "Gets information about triggers configured for a repository.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=CodeCommit_20150413.GetRepositoryTriggers"
						}
					}
				},
				{
					"name": "List Approval Rule Templates",
					"value": "List Approval Rule Templates",
					"action": "List Approval Rule Templates",
					"description": "Lists all approval rule templates in the specified AWS Region in your AWS account. If an AWS Region is not specified, the AWS Region where you are signed in is used.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=CodeCommit_20150413.ListApprovalRuleTemplates"
						}
					}
				},
				{
					"name": "List Associated Approval Rule Templates For Repository",
					"value": "List Associated Approval Rule Templates For Repository",
					"action": "List Associated Approval Rule Templates For Repository",
					"description": "Lists all approval rule templates that are associated with a specified repository.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=CodeCommit_20150413.ListAssociatedApprovalRuleTemplatesForRepository"
						}
					}
				},
				{
					"name": "List Branches",
					"value": "List Branches",
					"action": "List Branches",
					"description": "Gets information about one or more branches in a repository.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=CodeCommit_20150413.ListBranches"
						}
					}
				},
				{
					"name": "List Pull Requests",
					"value": "List Pull Requests",
					"action": "List Pull Requests",
					"description": "Returns a list of pull requests for a specified repository. The return list can be refined by pull request status or pull request author ARN.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=CodeCommit_20150413.ListPullRequests"
						}
					}
				},
				{
					"name": "List Repositories",
					"value": "List Repositories",
					"action": "List Repositories",
					"description": "Gets information about one or more repositories.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=CodeCommit_20150413.ListRepositories"
						}
					}
				},
				{
					"name": "List Repositories For Approval Rule Template",
					"value": "List Repositories For Approval Rule Template",
					"action": "List Repositories For Approval Rule Template",
					"description": "Lists all repositories associated with the specified approval rule template.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=CodeCommit_20150413.ListRepositoriesForApprovalRuleTemplate"
						}
					}
				},
				{
					"name": "List Tags For Resource",
					"value": "List Tags For Resource",
					"action": "List Tags For Resource",
					"description": "Gets information about AWS tags for a specified Amazon Resource Name (ARN) in AWS CodeCommit. For a list of valid resources in AWS CodeCommit, see <a href=\"https://docs.aws.amazon.com/codecommit/latest/userguide/auth-and-access-control-iam-access-control-identity-based.html#arn-formats\">CodeCommit Resources and Operations</a> in the<i> AWS CodeCommit User Guide</i>.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=CodeCommit_20150413.ListTagsForResource"
						}
					}
				},
				{
					"name": "Merge Branches By Fast Forward",
					"value": "Merge Branches By Fast Forward",
					"action": "Merge Branches By Fast Forward",
					"description": "Merges two branches using the fast-forward merge strategy.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=CodeCommit_20150413.MergeBranchesByFastForward"
						}
					}
				},
				{
					"name": "Merge Branches By Squash",
					"value": "Merge Branches By Squash",
					"action": "Merge Branches By Squash",
					"description": "Merges two branches using the squash merge strategy.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=CodeCommit_20150413.MergeBranchesBySquash"
						}
					}
				},
				{
					"name": "Merge Branches By Three Way",
					"value": "Merge Branches By Three Way",
					"action": "Merge Branches By Three Way",
					"description": "Merges two specified branches using the three-way merge strategy.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=CodeCommit_20150413.MergeBranchesByThreeWay"
						}
					}
				},
				{
					"name": "Merge Pull Request By Fast Forward",
					"value": "Merge Pull Request By Fast Forward",
					"action": "Merge Pull Request By Fast Forward",
					"description": "Attempts to merge the source commit of a pull request into the specified destination branch for that pull request at the specified commit using the fast-forward merge strategy. If the merge is successful, it closes the pull request.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=CodeCommit_20150413.MergePullRequestByFastForward"
						}
					}
				},
				{
					"name": "Merge Pull Request By Squash",
					"value": "Merge Pull Request By Squash",
					"action": "Merge Pull Request By Squash",
					"description": "Attempts to merge the source commit of a pull request into the specified destination branch for that pull request at the specified commit using the squash merge strategy. If the merge is successful, it closes the pull request.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=CodeCommit_20150413.MergePullRequestBySquash"
						}
					}
				},
				{
					"name": "Merge Pull Request By Three Way",
					"value": "Merge Pull Request By Three Way",
					"action": "Merge Pull Request By Three Way",
					"description": "Attempts to merge the source commit of a pull request into the specified destination branch for that pull request at the specified commit using the three-way merge strategy. If the merge is successful, it closes the pull request.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=CodeCommit_20150413.MergePullRequestByThreeWay"
						}
					}
				},
				{
					"name": "Override Pull Request Approval Rules",
					"value": "Override Pull Request Approval Rules",
					"action": "Override Pull Request Approval Rules",
					"description": "Sets aside (overrides) all approval rule requirements for a specified pull request.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=CodeCommit_20150413.OverridePullRequestApprovalRules"
						}
					}
				},
				{
					"name": "Post Comment For Compared Commit",
					"value": "Post Comment For Compared Commit",
					"action": "Post Comment For Compared Commit",
					"description": "Posts a comment on the comparison between two commits.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=CodeCommit_20150413.PostCommentForComparedCommit"
						}
					}
				},
				{
					"name": "Post Comment For Pull Request",
					"value": "Post Comment For Pull Request",
					"action": "Post Comment For Pull Request",
					"description": "Posts a comment on a pull request.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=CodeCommit_20150413.PostCommentForPullRequest"
						}
					}
				},
				{
					"name": "Post Comment Reply",
					"value": "Post Comment Reply",
					"action": "Post Comment Reply",
					"description": "Posts a comment in reply to an existing comment on a comparison between commits or a pull request.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=CodeCommit_20150413.PostCommentReply"
						}
					}
				},
				{
					"name": "Put Comment Reaction",
					"value": "Put Comment Reaction",
					"action": "Put Comment Reaction",
					"description": "Adds or updates a reaction to a specified comment for the user whose identity is used to make the request. You can only add or update a reaction for yourself. You cannot add, modify, or delete a reaction for another user.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=CodeCommit_20150413.PutCommentReaction"
						}
					}
				},
				{
					"name": "Put File",
					"value": "Put File",
					"action": "Put File",
					"description": "Adds or updates a file in a branch in an AWS CodeCommit repository, and generates a commit for the addition in the specified branch.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=CodeCommit_20150413.PutFile"
						}
					}
				},
				{
					"name": "Put Repository Triggers",
					"value": "Put Repository Triggers",
					"action": "Put Repository Triggers",
					"description": "Replaces all triggers for a repository. Used to create or delete triggers.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=CodeCommit_20150413.PutRepositoryTriggers"
						}
					}
				},
				{
					"name": "Tag Resource",
					"value": "Tag Resource",
					"action": "Tag Resource",
					"description": "Adds or updates tags for a resource in AWS CodeCommit. For a list of valid resources in AWS CodeCommit, see <a href=\"https://docs.aws.amazon.com/codecommit/latest/userguide/auth-and-access-control-iam-access-control-identity-based.html#arn-formats\">CodeCommit Resources and Operations</a> in the <i>AWS CodeCommit User Guide</i>.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=CodeCommit_20150413.TagResource"
						}
					}
				},
				{
					"name": "Test Repository Triggers",
					"value": "Test Repository Triggers",
					"action": "Test Repository Triggers",
					"description": "Tests the functionality of repository triggers by sending information to the trigger target. If real data is available in the repository, the test sends data from the last commit. If no data is available, sample data is generated.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=CodeCommit_20150413.TestRepositoryTriggers"
						}
					}
				},
				{
					"name": "Untag Resource",
					"value": "Untag Resource",
					"action": "Untag Resource",
					"description": "Removes tags for a resource in AWS CodeCommit. For a list of valid resources in AWS CodeCommit, see <a href=\"https://docs.aws.amazon.com/codecommit/latest/userguide/auth-and-access-control-iam-access-control-identity-based.html#arn-formats\">CodeCommit Resources and Operations</a> in the <i>AWS CodeCommit User Guide</i>.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=CodeCommit_20150413.UntagResource"
						}
					}
				},
				{
					"name": "Update Approval Rule Template Content",
					"value": "Update Approval Rule Template Content",
					"action": "Update Approval Rule Template Content",
					"description": "Updates the content of an approval rule template. You can change the number of required approvals, the membership of the approval rule, and whether an approval pool is defined.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=CodeCommit_20150413.UpdateApprovalRuleTemplateContent"
						}
					}
				},
				{
					"name": "Update Approval Rule Template Description",
					"value": "Update Approval Rule Template Description",
					"action": "Update Approval Rule Template Description",
					"description": "Updates the description for a specified approval rule template.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=CodeCommit_20150413.UpdateApprovalRuleTemplateDescription"
						}
					}
				},
				{
					"name": "Update Approval Rule Template Name",
					"value": "Update Approval Rule Template Name",
					"action": "Update Approval Rule Template Name",
					"description": "Updates the name of a specified approval rule template.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=CodeCommit_20150413.UpdateApprovalRuleTemplateName"
						}
					}
				},
				{
					"name": "Update Comment",
					"value": "Update Comment",
					"action": "Update Comment",
					"description": "Replaces the contents of a comment.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=CodeCommit_20150413.UpdateComment"
						}
					}
				},
				{
					"name": "Update Default Branch",
					"value": "Update Default Branch",
					"action": "Update Default Branch",
					"description": "<p>Sets or changes the default branch name for the specified repository.</p> <note> <p>If you use this operation to change the default branch name to the current default branch name, a success message is returned even though the default branch did not change.</p> </note>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=CodeCommit_20150413.UpdateDefaultBranch"
						}
					}
				},
				{
					"name": "Update Pull Request Approval Rule Content",
					"value": "Update Pull Request Approval Rule Content",
					"action": "Update Pull Request Approval Rule Content",
					"description": "Updates the structure of an approval rule created specifically for a pull request. For example, you can change the number of required approvers and the approval pool for approvers. ",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=CodeCommit_20150413.UpdatePullRequestApprovalRuleContent"
						}
					}
				},
				{
					"name": "Update Pull Request Approval State",
					"value": "Update Pull Request Approval State",
					"action": "Update Pull Request Approval State",
					"description": "Updates the state of a user's approval on a pull request. The user is derived from the signed-in account when the request is made.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=CodeCommit_20150413.UpdatePullRequestApprovalState"
						}
					}
				},
				{
					"name": "Update Pull Request Description",
					"value": "Update Pull Request Description",
					"action": "Update Pull Request Description",
					"description": "Replaces the contents of the description of a pull request.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=CodeCommit_20150413.UpdatePullRequestDescription"
						}
					}
				},
				{
					"name": "Update Pull Request Status",
					"value": "Update Pull Request Status",
					"action": "Update Pull Request Status",
					"description": "Updates the status of a pull request. ",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=CodeCommit_20150413.UpdatePullRequestStatus"
						}
					}
				},
				{
					"name": "Update Pull Request Title",
					"value": "Update Pull Request Title",
					"action": "Update Pull Request Title",
					"description": "Replaces the title of a pull request.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=CodeCommit_20150413.UpdatePullRequestTitle"
						}
					}
				},
				{
					"name": "Update Repository Description",
					"value": "Update Repository Description",
					"action": "Update Repository Description",
					"description": "<p>Sets or changes the comment or description for a repository.</p> <note> <p>The description field for a repository accepts all HTML characters and all valid Unicode characters. Applications that do not HTML-encode the description and display it in a webpage can expose users to potentially malicious code. Make sure that you HTML-encode the description field in any application that uses this API to display the repository description on a webpage.</p> </note>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=CodeCommit_20150413.UpdateRepositoryDescription"
						}
					}
				},
				{
					"name": "Update Repository Name",
					"value": "Update Repository Name",
					"action": "Update Repository Name",
					"description": "Renames a repository. The repository name must be unique across the calling AWS account. Repository names are limited to 100 alphanumeric, dash, and underscore characters, and cannot include certain characters. The suffix .git is prohibited. For more information about the limits on repository names, see <a href=\"https://docs.aws.amazon.com/codecommit/latest/userguide/limits.html\">Limits</a> in the AWS CodeCommit User Guide.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=CodeCommit_20150413.UpdateRepositoryName"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "POST /#X-Amz-Target=CodeCommit_20150413.AssociateApprovalRuleTemplateWithRepository",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Associate Approval Rule Template With Repository"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "CodeCommit_20150413.AssociateApprovalRuleTemplateWithRepository",
			"type": "options",
			"options": [
				{
					"name": "Code Commit 20150413 Associate Approval Rule Template With Repository",
					"value": "CodeCommit_20150413.AssociateApprovalRuleTemplateWithRepository"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Associate Approval Rule Template With Repository"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Approval Rule Template Name",
			"name": "approvalRuleTemplateName",
			"type": "string",
			"default": "",
			"description": "The name for the approval rule template. ",
			"routing": {
				"send": {
					"property": "approvalRuleTemplateName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Associate Approval Rule Template With Repository"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Repository Name",
			"name": "repositoryName",
			"type": "string",
			"default": "",
			"description": "The name of the repository that you want to associate with the template.",
			"routing": {
				"send": {
					"property": "repositoryName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Associate Approval Rule Template With Repository"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Associate Approval Rule Template With Repository"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=CodeCommit_20150413.BatchAssociateApprovalRuleTemplateWithRepositories",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Batch Associate Approval Rule Template With Repositories"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "CodeCommit_20150413.BatchAssociateApprovalRuleTemplateWithRepositories",
			"type": "options",
			"options": [
				{
					"name": "Code Commit 20150413 Batch Associate Approval Rule Template With Repositories",
					"value": "CodeCommit_20150413.BatchAssociateApprovalRuleTemplateWithRepositories"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Batch Associate Approval Rule Template With Repositories"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Approval Rule Template Name",
			"name": "approvalRuleTemplateName",
			"type": "string",
			"default": "",
			"description": "The name of the template you want to associate with one or more repositories.",
			"routing": {
				"send": {
					"property": "approvalRuleTemplateName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Batch Associate Approval Rule Template With Repositories"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Repository Names",
			"name": "repositoryNames",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "<p>The names of the repositories you want to associate with the template.</p> <note> <p>The length constraint limit is for each string in the array. The array itself can be empty.</p> </note>",
			"routing": {
				"send": {
					"property": "repositoryNames",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Batch Associate Approval Rule Template With Repositories"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Batch Associate Approval Rule Template With Repositories"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=CodeCommit_20150413.BatchDescribeMergeConflicts",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Batch Describe Merge Conflicts"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "CodeCommit_20150413.BatchDescribeMergeConflicts",
			"type": "options",
			"options": [
				{
					"name": "Code Commit 20150413 Batch Describe Merge Conflicts",
					"value": "CodeCommit_20150413.BatchDescribeMergeConflicts"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Batch Describe Merge Conflicts"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Repository Name",
			"name": "repositoryName",
			"type": "string",
			"default": "",
			"description": "The name of the repository that contains the merge conflicts you want to review.",
			"routing": {
				"send": {
					"property": "repositoryName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Batch Describe Merge Conflicts"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Destination Commit Specifier",
			"name": "destinationCommitSpecifier",
			"type": "string",
			"default": "",
			"description": "The branch, tag, HEAD, or other fully qualified reference used to identify a commit (for example, a branch name or a full commit ID).",
			"routing": {
				"send": {
					"property": "destinationCommitSpecifier",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Batch Describe Merge Conflicts"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Source Commit Specifier",
			"name": "sourceCommitSpecifier",
			"type": "string",
			"default": "",
			"description": "The branch, tag, HEAD, or other fully qualified reference used to identify a commit (for example, a branch name or a full commit ID).",
			"routing": {
				"send": {
					"property": "sourceCommitSpecifier",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Batch Describe Merge Conflicts"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Merge Option",
			"name": "mergeOption",
			"type": "options",
			"default": "FAST_FORWARD_MERGE",
			"description": "The merge option or strategy you want to use to merge the code.",
			"options": [
				{
					"name": "FAST FORWARD MERGE",
					"value": "FAST_FORWARD_MERGE"
				},
				{
					"name": "SQUASH MERGE",
					"value": "SQUASH_MERGE"
				},
				{
					"name": "THREE WAY MERGE",
					"value": "THREE_WAY_MERGE"
				}
			],
			"routing": {
				"send": {
					"property": "mergeOption",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Batch Describe Merge Conflicts"
					]
				}
			}
		},
		{
			"displayName": "Max Merge Hunks",
			"name": "maxMergeHunks",
			"type": "number",
			"default": 0,
			"description": "The maximum number of merge hunks to include in the output.",
			"routing": {
				"send": {
					"property": "maxMergeHunks",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Batch Describe Merge Conflicts"
					]
				}
			}
		},
		{
			"displayName": "Max Conflict Files",
			"name": "maxConflictFiles",
			"type": "number",
			"default": 0,
			"description": "The maximum number of files to include in the output.",
			"routing": {
				"send": {
					"property": "maxConflictFiles",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Batch Describe Merge Conflicts"
					]
				}
			}
		},
		{
			"displayName": "File Paths",
			"name": "filePaths",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "The path of the target files used to describe the conflicts. If not specified, the default is all conflict files.",
			"routing": {
				"send": {
					"property": "filePaths",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Batch Describe Merge Conflicts"
					]
				}
			}
		},
		{
			"displayName": "Conflict Detail Level",
			"name": "conflictDetailLevel",
			"type": "options",
			"default": "FILE_LEVEL",
			"description": "The level of conflict detail to use. If unspecified, the default FILE_LEVEL is used, which returns a not-mergeable result if the same file has differences in both branches. If LINE_LEVEL is specified, a conflict is considered not mergeable if the same file in both branches has differences on the same line.",
			"options": [
				{
					"name": "FILE LEVEL",
					"value": "FILE_LEVEL"
				},
				{
					"name": "LINE LEVEL",
					"value": "LINE_LEVEL"
				}
			],
			"routing": {
				"send": {
					"property": "conflictDetailLevel",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Batch Describe Merge Conflicts"
					]
				}
			}
		},
		{
			"displayName": "Conflict Resolution Strategy",
			"name": "conflictResolutionStrategy",
			"type": "options",
			"default": "NONE",
			"description": "Specifies which branch to use when resolving conflicts, or whether to attempt automatically merging two versions of a file. The default is NONE, which requires any conflicts to be resolved manually before the merge operation is successful.",
			"options": [
				{
					"name": "NONE",
					"value": "NONE"
				},
				{
					"name": "ACCEPT SOURCE",
					"value": "ACCEPT_SOURCE"
				},
				{
					"name": "ACCEPT DESTINATION",
					"value": "ACCEPT_DESTINATION"
				},
				{
					"name": "AUTOMERGE",
					"value": "AUTOMERGE"
				}
			],
			"routing": {
				"send": {
					"property": "conflictResolutionStrategy",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Batch Describe Merge Conflicts"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"type": "string",
			"default": "",
			"description": "An enumeration token that, when provided in a request, returns the next batch of the results.",
			"routing": {
				"send": {
					"property": "nextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Batch Describe Merge Conflicts"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Batch Describe Merge Conflicts"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=CodeCommit_20150413.BatchDisassociateApprovalRuleTemplateFromRepositories",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Batch Disassociate Approval Rule Template From Repositories"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "CodeCommit_20150413.BatchDisassociateApprovalRuleTemplateFromRepositories",
			"type": "options",
			"options": [
				{
					"name": "Code Commit 20150413 Batch Disassociate Approval Rule Template From Repositories",
					"value": "CodeCommit_20150413.BatchDisassociateApprovalRuleTemplateFromRepositories"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Batch Disassociate Approval Rule Template From Repositories"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Approval Rule Template Name",
			"name": "approvalRuleTemplateName",
			"type": "string",
			"default": "",
			"description": "The name of the template that you want to disassociate from one or more repositories.",
			"routing": {
				"send": {
					"property": "approvalRuleTemplateName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Batch Disassociate Approval Rule Template From Repositories"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Repository Names",
			"name": "repositoryNames",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "<p>The repository names that you want to disassociate from the approval rule template.</p> <note> <p>The length constraint limit is for each string in the array. The array itself can be empty.</p> </note>",
			"routing": {
				"send": {
					"property": "repositoryNames",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Batch Disassociate Approval Rule Template From Repositories"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Batch Disassociate Approval Rule Template From Repositories"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=CodeCommit_20150413.BatchGetCommits",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Batch Get Commits"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "CodeCommit_20150413.BatchGetCommits",
			"type": "options",
			"options": [
				{
					"name": "Code Commit 20150413 Batch Get Commits",
					"value": "CodeCommit_20150413.BatchGetCommits"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Batch Get Commits"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Commit Ids",
			"name": "commitIds",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "<p>The full commit IDs of the commits to get information about.</p> <note> <p>You must supply the full SHA IDs of each commit. You cannot use shortened SHA IDs.</p> </note>",
			"routing": {
				"send": {
					"property": "commitIds",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Batch Get Commits"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Repository Name",
			"name": "repositoryName",
			"type": "string",
			"default": "",
			"description": "The name of the repository that contains the commits.",
			"routing": {
				"send": {
					"property": "repositoryName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Batch Get Commits"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Batch Get Commits"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=CodeCommit_20150413.BatchGetRepositories",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Batch Get Repositories"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "CodeCommit_20150413.BatchGetRepositories",
			"type": "options",
			"options": [
				{
					"name": "Code Commit 20150413 Batch Get Repositories",
					"value": "CodeCommit_20150413.BatchGetRepositories"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Batch Get Repositories"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Repository Names",
			"name": "repositoryNames",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "<p>The names of the repositories to get information about.</p> <note> <p>The length constraint limit is for each string in the array. The array itself can be empty.</p> </note>",
			"routing": {
				"send": {
					"property": "repositoryNames",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Batch Get Repositories"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Batch Get Repositories"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=CodeCommit_20150413.CreateApprovalRuleTemplate",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Approval Rule Template"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "CodeCommit_20150413.CreateApprovalRuleTemplate",
			"type": "options",
			"options": [
				{
					"name": "Code Commit 20150413 Create Approval Rule Template",
					"value": "CodeCommit_20150413.CreateApprovalRuleTemplate"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Approval Rule Template"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Approval Rule Template Name",
			"name": "approvalRuleTemplateName",
			"type": "string",
			"default": "",
			"description": "The name of the approval rule template. Provide descriptive names, because this name is applied to the approval rules created automatically in associated repositories.",
			"routing": {
				"send": {
					"property": "approvalRuleTemplateName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Approval Rule Template"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Approval Rule Template Content",
			"name": "approvalRuleTemplateContent",
			"type": "string",
			"default": "",
			"description": "<p>The content of the approval rule that is created on pull requests in associated repositories. If you specify one or more destination references (branches), approval rules are created in an associated repository only if their destination references (branches) match those specified in the template.</p> <note> <p>When you create the content of the approval rule template, you can specify approvers in an approval pool in one of two ways:</p> <ul> <li> <p> <b>CodeCommitApprovers</b>: This option only requires an AWS account and a resource. It can be used for both IAM users and federated access users whose name matches the provided resource name. This is a very powerful option that offers a great deal of flexibility. For example, if you specify the AWS account <i>123456789012</i> and <i>Mary_Major</i>, all of the following are counted as approvals coming from that user:</p> <ul> <li> <p>An IAM user in the account (arn:aws:iam::<i>123456789012</i>:user/<i>Mary_Major</i>)</p> </li> <li> <p>A federated user identified in IAM as Mary_Major (arn:aws:sts::<i>123456789012</i>:federated-user/<i>Mary_Major</i>)</p> </li> </ul> <p>This option does not recognize an active session of someone assuming the role of CodeCommitReview with a role session name of <i>Mary_Major</i> (arn:aws:sts::<i>123456789012</i>:assumed-role/CodeCommitReview/<i>Mary_Major</i>) unless you include a wildcard (*Mary_Major).</p> </li> <li> <p> <b>Fully qualified ARN</b>: This option allows you to specify the fully qualified Amazon Resource Name (ARN) of the IAM user or role. </p> </li> </ul> <p>For more information about IAM ARNs, wildcards, and formats, see <a href=\"https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_identifiers.html\">IAM Identifiers</a> in the <i>IAM User Guide</i>.</p> </note>",
			"routing": {
				"send": {
					"property": "approvalRuleTemplateContent",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Approval Rule Template"
					]
				}
			}
		},
		{
			"displayName": "Approval Rule Template Description",
			"name": "approvalRuleTemplateDescription",
			"type": "string",
			"default": "",
			"description": "The description of the approval rule template. Consider providing a description that explains what this template does and when it might be appropriate to associate it with repositories.",
			"routing": {
				"send": {
					"property": "approvalRuleTemplateDescription",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Approval Rule Template"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Approval Rule Template"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=CodeCommit_20150413.CreateBranch",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Branch"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "CodeCommit_20150413.CreateBranch",
			"type": "options",
			"options": [
				{
					"name": "Code Commit 20150413 Create Branch",
					"value": "CodeCommit_20150413.CreateBranch"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Branch"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Repository Name",
			"name": "repositoryName",
			"type": "string",
			"default": "",
			"description": "The name of the repository in which you want to create the new branch.",
			"routing": {
				"send": {
					"property": "repositoryName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Branch"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Branch Name",
			"name": "branchName",
			"type": "string",
			"default": "",
			"description": "The name of the new branch to create.",
			"routing": {
				"send": {
					"property": "branchName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Branch"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Commit Id",
			"name": "commitId",
			"type": "string",
			"default": "",
			"description": "The ID of the commit to point the new branch to.",
			"routing": {
				"send": {
					"property": "commitId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Branch"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Branch"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=CodeCommit_20150413.CreateCommit",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Commit"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "CodeCommit_20150413.CreateCommit",
			"type": "options",
			"options": [
				{
					"name": "Code Commit 20150413 Create Commit",
					"value": "CodeCommit_20150413.CreateCommit"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Commit"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Repository Name",
			"name": "repositoryName",
			"type": "string",
			"default": "",
			"description": "The name of the repository where you create the commit.",
			"routing": {
				"send": {
					"property": "repositoryName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Commit"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Branch Name",
			"name": "branchName",
			"type": "string",
			"default": "",
			"description": "The name of the branch where you create the commit.",
			"routing": {
				"send": {
					"property": "branchName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Commit"
					]
				}
			}
		},
		{
			"displayName": "Parent Commit Id",
			"name": "parentCommitId",
			"type": "string",
			"default": "",
			"description": "The ID of the commit that is the parent of the commit you create. Not required if this is an empty repository.",
			"routing": {
				"send": {
					"property": "parentCommitId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Commit"
					]
				}
			}
		},
		{
			"displayName": "Author Name",
			"name": "authorName",
			"type": "string",
			"default": "",
			"description": "The name of the author who created the commit. This information is used as both the author and committer for the commit.",
			"routing": {
				"send": {
					"property": "authorName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Commit"
					]
				}
			}
		},
		{
			"displayName": "Email",
			"name": "email",
			"type": "string",
			"default": "",
			"description": "The email address of the person who created the commit.",
			"routing": {
				"send": {
					"property": "email",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Commit"
					]
				}
			}
		},
		{
			"displayName": "Commit Message",
			"name": "commitMessage",
			"type": "string",
			"default": "",
			"description": "The commit message you want to include in the commit. Commit messages are limited to 256 KB. If no message is specified, a default message is used.",
			"routing": {
				"send": {
					"property": "commitMessage",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Commit"
					]
				}
			}
		},
		{
			"displayName": "Keep Empty Folders",
			"name": "keepEmptyFolders",
			"type": "boolean",
			"default": true,
			"description": "If the commit contains deletions, whether to keep a folder or folder structure if the changes leave the folders empty. If true, a ..gitkeep file is created for empty folders. The default is false.",
			"routing": {
				"send": {
					"property": "keepEmptyFolders",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Commit"
					]
				}
			}
		},
		{
			"displayName": "Put Files",
			"name": "putFiles",
			"type": "json",
			"default": "[\n  {\n    \"fileMode\": {},\n    \"fileContent\": {},\n    \"sourceFile\": {}\n  }\n]",
			"description": "The files to add or update in this commit.",
			"routing": {
				"send": {
					"property": "putFiles",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Commit"
					]
				}
			}
		},
		{
			"displayName": "Delete Files",
			"name": "deleteFiles",
			"type": "json",
			"default": "[\n  {}\n]",
			"description": "The files to delete in this commit. These files still exist in earlier commits.",
			"routing": {
				"send": {
					"property": "deleteFiles",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Commit"
					]
				}
			}
		},
		{
			"displayName": "Set File Modes",
			"name": "setFileModes",
			"type": "json",
			"default": "[\n  {\n    \"fileMode\": {}\n  }\n]",
			"description": "The file modes to update for files in this commit.",
			"routing": {
				"send": {
					"property": "setFileModes",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Commit"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Commit"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=CodeCommit_20150413.CreatePullRequest",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Pull Request"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "CodeCommit_20150413.CreatePullRequest",
			"type": "options",
			"options": [
				{
					"name": "Code Commit 20150413 Create Pull Request",
					"value": "CodeCommit_20150413.CreatePullRequest"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Pull Request"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Title",
			"name": "title",
			"type": "string",
			"default": "",
			"description": "The title of the pull request. This title is used to identify the pull request to other users in the repository.",
			"routing": {
				"send": {
					"property": "title",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Pull Request"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "description",
			"type": "string",
			"default": "",
			"description": "A description of the pull request.",
			"routing": {
				"send": {
					"property": "description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Pull Request"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Targets",
			"name": "targets",
			"type": "json",
			"default": "[\n  {\n    \"sourceReference\": {},\n    \"destinationReference\": {}\n  }\n]",
			"description": "The targets for the pull request, including the source of the code to be reviewed (the source branch) and the destination where the creator of the pull request intends the code to be merged after the pull request is closed (the destination branch).",
			"routing": {
				"send": {
					"property": "targets",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Pull Request"
					]
				}
			}
		},
		{
			"displayName": "Client Request Token",
			"name": "clientRequestToken",
			"type": "string",
			"default": "",
			"description": "<p>A unique, client-generated idempotency token that, when provided in a request, ensures the request cannot be repeated with a changed parameter. If a request is received with the same parameters and a token is included, the request returns information about the initial request that used that token.</p> <note> <p>The AWS SDKs prepopulate client request tokens. If you are using an AWS SDK, an idempotency token is created for you.</p> </note>",
			"routing": {
				"send": {
					"property": "clientRequestToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Pull Request"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Pull Request"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=CodeCommit_20150413.CreatePullRequestApprovalRule",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Pull Request Approval Rule"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "CodeCommit_20150413.CreatePullRequestApprovalRule",
			"type": "options",
			"options": [
				{
					"name": "Code Commit 20150413 Create Pull Request Approval Rule",
					"value": "CodeCommit_20150413.CreatePullRequestApprovalRule"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Pull Request Approval Rule"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Pull Request Id",
			"name": "pullRequestId",
			"type": "string",
			"default": "",
			"description": "The system-generated ID of the pull request for which you want to create the approval rule.",
			"routing": {
				"send": {
					"property": "pullRequestId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Pull Request Approval Rule"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Approval Rule Name",
			"name": "approvalRuleName",
			"type": "string",
			"default": "",
			"description": "The name for the approval rule.",
			"routing": {
				"send": {
					"property": "approvalRuleName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Pull Request Approval Rule"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Approval Rule Content",
			"name": "approvalRuleContent",
			"type": "string",
			"default": "",
			"description": "<p>The content of the approval rule, including the number of approvals needed and the structure of an approval pool defined for approvals, if any. For more information about approval pools, see the AWS CodeCommit User Guide.</p> <note> <p>When you create the content of the approval rule, you can specify approvers in an approval pool in one of two ways:</p> <ul> <li> <p> <b>CodeCommitApprovers</b>: This option only requires an AWS account and a resource. It can be used for both IAM users and federated access users whose name matches the provided resource name. This is a very powerful option that offers a great deal of flexibility. For example, if you specify the AWS account <i>123456789012</i> and <i>Mary_Major</i>, all of the following would be counted as approvals coming from that user:</p> <ul> <li> <p>An IAM user in the account (arn:aws:iam::<i>123456789012</i>:user/<i>Mary_Major</i>)</p> </li> <li> <p>A federated user identified in IAM as Mary_Major (arn:aws:sts::<i>123456789012</i>:federated-user/<i>Mary_Major</i>)</p> </li> </ul> <p>This option does not recognize an active session of someone assuming the role of CodeCommitReview with a role session name of <i>Mary_Major</i> (arn:aws:sts::<i>123456789012</i>:assumed-role/CodeCommitReview/<i>Mary_Major</i>) unless you include a wildcard (*Mary_Major).</p> </li> <li> <p> <b>Fully qualified ARN</b>: This option allows you to specify the fully qualified Amazon Resource Name (ARN) of the IAM user or role. </p> </li> </ul> <p>For more information about IAM ARNs, wildcards, and formats, see <a href=\"https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_identifiers.html\">IAM Identifiers</a> in the <i>IAM User Guide</i>.</p> </note>",
			"routing": {
				"send": {
					"property": "approvalRuleContent",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Pull Request Approval Rule"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Pull Request Approval Rule"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=CodeCommit_20150413.CreateRepository",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Repository"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "CodeCommit_20150413.CreateRepository",
			"type": "options",
			"options": [
				{
					"name": "Code Commit 20150413 Create Repository",
					"value": "CodeCommit_20150413.CreateRepository"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Repository"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Repository Name",
			"name": "repositoryName",
			"type": "string",
			"default": "",
			"description": "<p>The name of the new repository to be created.</p> <note> <p>The repository name must be unique across the calling AWS account. Repository names are limited to 100 alphanumeric, dash, and underscore characters, and cannot include certain characters. For more information about the limits on repository names, see <a href=\"https://docs.aws.amazon.com/codecommit/latest/userguide/limits.html\">Limits</a> in the <i>AWS CodeCommit User Guide</i>. The suffix .git is prohibited.</p> </note>",
			"routing": {
				"send": {
					"property": "repositoryName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Repository"
					]
				}
			}
		},
		{
			"displayName": "Repository Description",
			"name": "repositoryDescription",
			"type": "string",
			"default": "",
			"description": "<p>A comment or description about the new repository.</p> <note> <p>The description field for a repository accepts all HTML characters and all valid Unicode characters. Applications that do not HTML-encode the description and display it in a webpage can expose users to potentially malicious code. Make sure that you HTML-encode the description field in any application that uses this API to display the repository description on a webpage.</p> </note>",
			"routing": {
				"send": {
					"property": "repositoryDescription",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Repository"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "tags",
			"type": "json",
			"default": "{}",
			"description": "One or more tag key-value pairs to use when tagging this repository.",
			"routing": {
				"send": {
					"property": "tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Repository"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Repository"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=CodeCommit_20150413.CreateUnreferencedMergeCommit",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Unreferenced Merge Commit"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "CodeCommit_20150413.CreateUnreferencedMergeCommit",
			"type": "options",
			"options": [
				{
					"name": "Code Commit 20150413 Create Unreferenced Merge Commit",
					"value": "CodeCommit_20150413.CreateUnreferencedMergeCommit"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Unreferenced Merge Commit"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Repository Name",
			"name": "repositoryName",
			"type": "string",
			"default": "",
			"description": "The name of the repository where you want to create the unreferenced merge commit.",
			"routing": {
				"send": {
					"property": "repositoryName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Unreferenced Merge Commit"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Source Commit Specifier",
			"name": "sourceCommitSpecifier",
			"type": "string",
			"default": "",
			"description": "The branch, tag, HEAD, or other fully qualified reference used to identify a commit (for example, a branch name or a full commit ID).",
			"routing": {
				"send": {
					"property": "sourceCommitSpecifier",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Unreferenced Merge Commit"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Destination Commit Specifier",
			"name": "destinationCommitSpecifier",
			"type": "string",
			"default": "",
			"description": "The branch, tag, HEAD, or other fully qualified reference used to identify a commit (for example, a branch name or a full commit ID).",
			"routing": {
				"send": {
					"property": "destinationCommitSpecifier",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Unreferenced Merge Commit"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Merge Option",
			"name": "mergeOption",
			"type": "options",
			"default": "FAST_FORWARD_MERGE",
			"description": "The merge option or strategy you want to use to merge the code.",
			"options": [
				{
					"name": "FAST FORWARD MERGE",
					"value": "FAST_FORWARD_MERGE"
				},
				{
					"name": "SQUASH MERGE",
					"value": "SQUASH_MERGE"
				},
				{
					"name": "THREE WAY MERGE",
					"value": "THREE_WAY_MERGE"
				}
			],
			"routing": {
				"send": {
					"property": "mergeOption",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Unreferenced Merge Commit"
					]
				}
			}
		},
		{
			"displayName": "Conflict Detail Level",
			"name": "conflictDetailLevel",
			"type": "options",
			"default": "FILE_LEVEL",
			"description": "The level of conflict detail to use. If unspecified, the default FILE_LEVEL is used, which returns a not-mergeable result if the same file has differences in both branches. If LINE_LEVEL is specified, a conflict is considered not mergeable if the same file in both branches has differences on the same line.",
			"options": [
				{
					"name": "FILE LEVEL",
					"value": "FILE_LEVEL"
				},
				{
					"name": "LINE LEVEL",
					"value": "LINE_LEVEL"
				}
			],
			"routing": {
				"send": {
					"property": "conflictDetailLevel",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Unreferenced Merge Commit"
					]
				}
			}
		},
		{
			"displayName": "Conflict Resolution Strategy",
			"name": "conflictResolutionStrategy",
			"type": "options",
			"default": "NONE",
			"description": "Specifies which branch to use when resolving conflicts, or whether to attempt automatically merging two versions of a file. The default is NONE, which requires any conflicts to be resolved manually before the merge operation is successful.",
			"options": [
				{
					"name": "NONE",
					"value": "NONE"
				},
				{
					"name": "ACCEPT SOURCE",
					"value": "ACCEPT_SOURCE"
				},
				{
					"name": "ACCEPT DESTINATION",
					"value": "ACCEPT_DESTINATION"
				},
				{
					"name": "AUTOMERGE",
					"value": "AUTOMERGE"
				}
			],
			"routing": {
				"send": {
					"property": "conflictResolutionStrategy",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Unreferenced Merge Commit"
					]
				}
			}
		},
		{
			"displayName": "Author Name",
			"name": "authorName",
			"type": "string",
			"default": "",
			"description": "The name of the author who created the unreferenced commit. This information is used as both the author and committer for the commit.",
			"routing": {
				"send": {
					"property": "authorName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Unreferenced Merge Commit"
					]
				}
			}
		},
		{
			"displayName": "Email",
			"name": "email",
			"type": "string",
			"default": "",
			"description": "The email address for the person who created the unreferenced commit.",
			"routing": {
				"send": {
					"property": "email",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Unreferenced Merge Commit"
					]
				}
			}
		},
		{
			"displayName": "Commit Message",
			"name": "commitMessage",
			"type": "string",
			"default": "",
			"description": "The commit message for the unreferenced commit.",
			"routing": {
				"send": {
					"property": "commitMessage",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Unreferenced Merge Commit"
					]
				}
			}
		},
		{
			"displayName": "Keep Empty Folders",
			"name": "keepEmptyFolders",
			"type": "boolean",
			"default": true,
			"description": "If the commit contains deletions, whether to keep a folder or folder structure if the changes leave the folders empty. If this is specified as true, a .gitkeep file is created for empty folders. The default is false.",
			"routing": {
				"send": {
					"property": "keepEmptyFolders",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Unreferenced Merge Commit"
					]
				}
			}
		},
		{
			"displayName": "Conflict Resolution",
			"name": "conflictResolution",
			"type": "json",
			"default": "{\n  \"replaceContents\": [\n    {\n      \"filePath\": {},\n      \"replacementType\": {},\n      \"content\": {},\n      \"fileMode\": {}\n    }\n  ],\n  \"deleteFiles\": {},\n  \"setFileModes\": {}\n}",
			"description": "If AUTOMERGE is the conflict resolution strategy, a list of inputs to use when resolving conflicts during a merge.",
			"routing": {
				"send": {
					"property": "conflictResolution",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Unreferenced Merge Commit"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Unreferenced Merge Commit"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=CodeCommit_20150413.DeleteApprovalRuleTemplate",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Approval Rule Template"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "CodeCommit_20150413.DeleteApprovalRuleTemplate",
			"type": "options",
			"options": [
				{
					"name": "Code Commit 20150413 Delete Approval Rule Template",
					"value": "CodeCommit_20150413.DeleteApprovalRuleTemplate"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Approval Rule Template"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Approval Rule Template Name",
			"name": "approvalRuleTemplateName",
			"type": "string",
			"default": "",
			"description": "The name of the approval rule template to delete.",
			"routing": {
				"send": {
					"property": "approvalRuleTemplateName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Approval Rule Template"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Approval Rule Template"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=CodeCommit_20150413.DeleteBranch",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Branch"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "CodeCommit_20150413.DeleteBranch",
			"type": "options",
			"options": [
				{
					"name": "Code Commit 20150413 Delete Branch",
					"value": "CodeCommit_20150413.DeleteBranch"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Branch"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Repository Name",
			"name": "repositoryName",
			"type": "string",
			"default": "",
			"description": "The name of the repository that contains the branch to be deleted.",
			"routing": {
				"send": {
					"property": "repositoryName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Branch"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Branch Name",
			"name": "branchName",
			"type": "string",
			"default": "",
			"description": "The name of the branch to delete.",
			"routing": {
				"send": {
					"property": "branchName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Branch"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Branch"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=CodeCommit_20150413.DeleteCommentContent",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Comment Content"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "CodeCommit_20150413.DeleteCommentContent",
			"type": "options",
			"options": [
				{
					"name": "Code Commit 20150413 Delete Comment Content",
					"value": "CodeCommit_20150413.DeleteCommentContent"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Comment Content"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Comment Id",
			"name": "commentId",
			"type": "string",
			"default": "",
			"description": "The unique, system-generated ID of the comment. To get this ID, use <a>GetCommentsForComparedCommit</a> or <a>GetCommentsForPullRequest</a>.",
			"routing": {
				"send": {
					"property": "commentId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Comment Content"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Comment Content"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=CodeCommit_20150413.DeleteFile",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete File"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "CodeCommit_20150413.DeleteFile",
			"type": "options",
			"options": [
				{
					"name": "Code Commit 20150413 Delete File",
					"value": "CodeCommit_20150413.DeleteFile"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete File"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Repository Name",
			"name": "repositoryName",
			"type": "string",
			"default": "",
			"description": "The name of the repository that contains the file to delete.",
			"routing": {
				"send": {
					"property": "repositoryName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete File"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Branch Name",
			"name": "branchName",
			"type": "string",
			"default": "",
			"description": "The name of the branch where the commit that deletes the file is made.",
			"routing": {
				"send": {
					"property": "branchName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete File"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "File Path",
			"name": "filePath",
			"type": "string",
			"default": "",
			"description": "The fully qualified path to the file that to be deleted, including the full name and extension of that file. For example, /examples/file.md is a fully qualified path to a file named file.md in a folder named examples.",
			"routing": {
				"send": {
					"property": "filePath",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete File"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Parent Commit Id",
			"name": "parentCommitId",
			"type": "string",
			"default": "",
			"description": "The ID of the commit that is the tip of the branch where you want to create the commit that deletes the file. This must be the HEAD commit for the branch. The commit that deletes the file is created from this commit ID.",
			"routing": {
				"send": {
					"property": "parentCommitId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete File"
					]
				}
			}
		},
		{
			"displayName": "Keep Empty Folders",
			"name": "keepEmptyFolders",
			"type": "boolean",
			"default": true,
			"description": "If a file is the only object in the folder or directory, specifies whether to delete the folder or directory that contains the file. By default, empty folders are deleted. This includes empty folders that are part of the directory structure. For example, if the path to a file is dir1/dir2/dir3/dir4, and dir2 and dir3 are empty, deleting the last file in dir4 also deletes the empty folders dir4, dir3, and dir2.",
			"routing": {
				"send": {
					"property": "keepEmptyFolders",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete File"
					]
				}
			}
		},
		{
			"displayName": "Commit Message",
			"name": "commitMessage",
			"type": "string",
			"default": "",
			"description": "The commit message you want to include as part of deleting the file. Commit messages are limited to 256 KB. If no message is specified, a default message is used.",
			"routing": {
				"send": {
					"property": "commitMessage",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete File"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"description": "The name of the author of the commit that deletes the file. If no name is specified, the user's ARN is used as the author name and committer name.",
			"routing": {
				"send": {
					"property": "name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete File"
					]
				}
			}
		},
		{
			"displayName": "Email",
			"name": "email",
			"type": "string",
			"default": "",
			"description": "The email address for the commit that deletes the file. If no email address is specified, the email address is left blank.",
			"routing": {
				"send": {
					"property": "email",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete File"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete File"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=CodeCommit_20150413.DeletePullRequestApprovalRule",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Pull Request Approval Rule"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "CodeCommit_20150413.DeletePullRequestApprovalRule",
			"type": "options",
			"options": [
				{
					"name": "Code Commit 20150413 Delete Pull Request Approval Rule",
					"value": "CodeCommit_20150413.DeletePullRequestApprovalRule"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Pull Request Approval Rule"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Pull Request Id",
			"name": "pullRequestId",
			"type": "string",
			"default": "",
			"description": "The system-generated ID of the pull request that contains the approval rule you want to delete.",
			"routing": {
				"send": {
					"property": "pullRequestId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Pull Request Approval Rule"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Approval Rule Name",
			"name": "approvalRuleName",
			"type": "string",
			"default": "",
			"description": "The name of the approval rule you want to delete.",
			"routing": {
				"send": {
					"property": "approvalRuleName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Pull Request Approval Rule"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Pull Request Approval Rule"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=CodeCommit_20150413.DeleteRepository",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Repository"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "CodeCommit_20150413.DeleteRepository",
			"type": "options",
			"options": [
				{
					"name": "Code Commit 20150413 Delete Repository",
					"value": "CodeCommit_20150413.DeleteRepository"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Repository"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Repository Name",
			"name": "repositoryName",
			"type": "string",
			"default": "",
			"description": "The name of the repository to delete.",
			"routing": {
				"send": {
					"property": "repositoryName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Repository"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Repository"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=CodeCommit_20150413.DescribeMergeConflicts",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Merge Conflicts"
					]
				}
			}
		},
		{
			"displayName": "Max Merge Hunks",
			"name": "maxMergeHunks",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxMergeHunks",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Merge Conflicts"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "nextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Merge Conflicts"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "CodeCommit_20150413.DescribeMergeConflicts",
			"type": "options",
			"options": [
				{
					"name": "Code Commit 20150413 Describe Merge Conflicts",
					"value": "CodeCommit_20150413.DescribeMergeConflicts"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Merge Conflicts"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Repository Name",
			"name": "repositoryName",
			"type": "string",
			"default": "",
			"description": "The name of the repository where you want to get information about a merge conflict.",
			"routing": {
				"send": {
					"property": "repositoryName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Merge Conflicts"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Destination Commit Specifier",
			"name": "destinationCommitSpecifier",
			"type": "string",
			"default": "",
			"description": "The branch, tag, HEAD, or other fully qualified reference used to identify a commit (for example, a branch name or a full commit ID).",
			"routing": {
				"send": {
					"property": "destinationCommitSpecifier",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Merge Conflicts"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Source Commit Specifier",
			"name": "sourceCommitSpecifier",
			"type": "string",
			"default": "",
			"description": "The branch, tag, HEAD, or other fully qualified reference used to identify a commit (for example, a branch name or a full commit ID).",
			"routing": {
				"send": {
					"property": "sourceCommitSpecifier",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Merge Conflicts"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Merge Option",
			"name": "mergeOption",
			"type": "options",
			"default": "FAST_FORWARD_MERGE",
			"description": "The merge option or strategy you want to use to merge the code.",
			"options": [
				{
					"name": "FAST FORWARD MERGE",
					"value": "FAST_FORWARD_MERGE"
				},
				{
					"name": "SQUASH MERGE",
					"value": "SQUASH_MERGE"
				},
				{
					"name": "THREE WAY MERGE",
					"value": "THREE_WAY_MERGE"
				}
			],
			"routing": {
				"send": {
					"property": "mergeOption",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Merge Conflicts"
					]
				}
			}
		},
		{
			"displayName": "Max Merge Hunks",
			"name": "maxMergeHunks",
			"type": "number",
			"default": 0,
			"description": "The maximum number of merge hunks to include in the output.",
			"routing": {
				"send": {
					"property": "maxMergeHunks",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Merge Conflicts"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "File Path",
			"name": "filePath",
			"type": "string",
			"default": "",
			"description": "The path of the target files used to describe the conflicts. ",
			"routing": {
				"send": {
					"property": "filePath",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Merge Conflicts"
					]
				}
			}
		},
		{
			"displayName": "Conflict Detail Level",
			"name": "conflictDetailLevel",
			"type": "options",
			"default": "FILE_LEVEL",
			"description": "The level of conflict detail to use. If unspecified, the default FILE_LEVEL is used, which returns a not-mergeable result if the same file has differences in both branches. If LINE_LEVEL is specified, a conflict is considered not mergeable if the same file in both branches has differences on the same line.",
			"options": [
				{
					"name": "FILE LEVEL",
					"value": "FILE_LEVEL"
				},
				{
					"name": "LINE LEVEL",
					"value": "LINE_LEVEL"
				}
			],
			"routing": {
				"send": {
					"property": "conflictDetailLevel",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Merge Conflicts"
					]
				}
			}
		},
		{
			"displayName": "Conflict Resolution Strategy",
			"name": "conflictResolutionStrategy",
			"type": "options",
			"default": "NONE",
			"description": "Specifies which branch to use when resolving conflicts, or whether to attempt automatically merging two versions of a file. The default is NONE, which requires any conflicts to be resolved manually before the merge operation is successful.",
			"options": [
				{
					"name": "NONE",
					"value": "NONE"
				},
				{
					"name": "ACCEPT SOURCE",
					"value": "ACCEPT_SOURCE"
				},
				{
					"name": "ACCEPT DESTINATION",
					"value": "ACCEPT_DESTINATION"
				},
				{
					"name": "AUTOMERGE",
					"value": "AUTOMERGE"
				}
			],
			"routing": {
				"send": {
					"property": "conflictResolutionStrategy",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Merge Conflicts"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"type": "string",
			"default": "",
			"description": "An enumeration token that, when provided in a request, returns the next batch of the results.",
			"routing": {
				"send": {
					"property": "nextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Merge Conflicts"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Merge Conflicts"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=CodeCommit_20150413.DescribePullRequestEvents",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Pull Request Events"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "maxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Pull Request Events"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "nextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Pull Request Events"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "CodeCommit_20150413.DescribePullRequestEvents",
			"type": "options",
			"options": [
				{
					"name": "Code Commit 20150413 Describe Pull Request Events",
					"value": "CodeCommit_20150413.DescribePullRequestEvents"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Pull Request Events"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Pull Request Id",
			"name": "pullRequestId",
			"type": "string",
			"default": "",
			"description": "The system-generated ID of the pull request. To get this ID, use <a>ListPullRequests</a>.",
			"routing": {
				"send": {
					"property": "pullRequestId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Pull Request Events"
					]
				}
			}
		},
		{
			"displayName": "Pull Request Event Type",
			"name": "pullRequestEventType",
			"type": "options",
			"default": "PULL_REQUEST_CREATED",
			"description": "Optional. The pull request event type about which you want to return information.",
			"options": [
				{
					"name": "PULL REQUEST CREATED",
					"value": "PULL_REQUEST_CREATED"
				},
				{
					"name": "PULL REQUEST STATUS CHANGED",
					"value": "PULL_REQUEST_STATUS_CHANGED"
				},
				{
					"name": "PULL REQUEST SOURCE REFERENCE UPDATED",
					"value": "PULL_REQUEST_SOURCE_REFERENCE_UPDATED"
				},
				{
					"name": "PULL REQUEST MERGE STATE CHANGED",
					"value": "PULL_REQUEST_MERGE_STATE_CHANGED"
				},
				{
					"name": "PULL REQUEST APPROVAL RULE CREATED",
					"value": "PULL_REQUEST_APPROVAL_RULE_CREATED"
				},
				{
					"name": "PULL REQUEST APPROVAL RULE UPDATED",
					"value": "PULL_REQUEST_APPROVAL_RULE_UPDATED"
				},
				{
					"name": "PULL REQUEST APPROVAL RULE DELETED",
					"value": "PULL_REQUEST_APPROVAL_RULE_DELETED"
				},
				{
					"name": "PULL REQUEST APPROVAL RULE OVERRIDDEN",
					"value": "PULL_REQUEST_APPROVAL_RULE_OVERRIDDEN"
				},
				{
					"name": "PULL REQUEST APPROVAL STATE CHANGED",
					"value": "PULL_REQUEST_APPROVAL_STATE_CHANGED"
				}
			],
			"routing": {
				"send": {
					"property": "pullRequestEventType",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Pull Request Events"
					]
				}
			}
		},
		{
			"displayName": "Actor Arn",
			"name": "actorArn",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) of the user whose actions resulted in the event. Examples include updating the pull request with more commits or changing the status of a pull request.",
			"routing": {
				"send": {
					"property": "actorArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Pull Request Events"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"type": "string",
			"default": "",
			"description": "An enumeration token that, when provided in a request, returns the next batch of the results.",
			"routing": {
				"send": {
					"property": "nextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Pull Request Events"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "maxResults",
			"type": "number",
			"default": 0,
			"description": "A non-zero, non-negative integer used to limit the number of returned results. The default is 100 events, which is also the maximum number of events that can be returned in a result.",
			"routing": {
				"send": {
					"property": "maxResults",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Pull Request Events"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Pull Request Events"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=CodeCommit_20150413.DisassociateApprovalRuleTemplateFromRepository",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Disassociate Approval Rule Template From Repository"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "CodeCommit_20150413.DisassociateApprovalRuleTemplateFromRepository",
			"type": "options",
			"options": [
				{
					"name": "Code Commit 20150413 Disassociate Approval Rule Template From Repository",
					"value": "CodeCommit_20150413.DisassociateApprovalRuleTemplateFromRepository"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Disassociate Approval Rule Template From Repository"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Approval Rule Template Name",
			"name": "approvalRuleTemplateName",
			"type": "string",
			"default": "",
			"description": "The name of the approval rule template to disassociate from a specified repository.",
			"routing": {
				"send": {
					"property": "approvalRuleTemplateName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Disassociate Approval Rule Template From Repository"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Repository Name",
			"name": "repositoryName",
			"type": "string",
			"default": "",
			"description": "The name of the repository you want to disassociate from the template.",
			"routing": {
				"send": {
					"property": "repositoryName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Disassociate Approval Rule Template From Repository"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Disassociate Approval Rule Template From Repository"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=CodeCommit_20150413.EvaluatePullRequestApprovalRules",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Evaluate Pull Request Approval Rules"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "CodeCommit_20150413.EvaluatePullRequestApprovalRules",
			"type": "options",
			"options": [
				{
					"name": "Code Commit 20150413 Evaluate Pull Request Approval Rules",
					"value": "CodeCommit_20150413.EvaluatePullRequestApprovalRules"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Evaluate Pull Request Approval Rules"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Pull Request Id",
			"name": "pullRequestId",
			"type": "string",
			"default": "",
			"description": "The system-generated ID of the pull request you want to evaluate.",
			"routing": {
				"send": {
					"property": "pullRequestId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Evaluate Pull Request Approval Rules"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Revision Id",
			"name": "revisionId",
			"type": "string",
			"default": "",
			"description": "The system-generated ID for the pull request revision. To retrieve the most recent revision ID for a pull request, use <a>GetPullRequest</a>.",
			"routing": {
				"send": {
					"property": "revisionId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Evaluate Pull Request Approval Rules"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Evaluate Pull Request Approval Rules"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=CodeCommit_20150413.GetApprovalRuleTemplate",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Approval Rule Template"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "CodeCommit_20150413.GetApprovalRuleTemplate",
			"type": "options",
			"options": [
				{
					"name": "Code Commit 20150413 Get Approval Rule Template",
					"value": "CodeCommit_20150413.GetApprovalRuleTemplate"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Approval Rule Template"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Approval Rule Template Name",
			"name": "approvalRuleTemplateName",
			"type": "string",
			"default": "",
			"description": "The name of the approval rule template for which you want to get information.",
			"routing": {
				"send": {
					"property": "approvalRuleTemplateName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Approval Rule Template"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Approval Rule Template"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=CodeCommit_20150413.GetBlob",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Blob"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "CodeCommit_20150413.GetBlob",
			"type": "options",
			"options": [
				{
					"name": "Code Commit 20150413 Get Blob",
					"value": "CodeCommit_20150413.GetBlob"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Blob"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Repository Name",
			"name": "repositoryName",
			"type": "string",
			"default": "",
			"description": "The name of the repository that contains the blob.",
			"routing": {
				"send": {
					"property": "repositoryName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Blob"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Blob Id",
			"name": "blobId",
			"type": "string",
			"default": "",
			"description": "The ID of the blob, which is its SHA-1 pointer.",
			"routing": {
				"send": {
					"property": "blobId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Blob"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Blob"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=CodeCommit_20150413.GetBranch",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Branch"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "CodeCommit_20150413.GetBranch",
			"type": "options",
			"options": [
				{
					"name": "Code Commit 20150413 Get Branch",
					"value": "CodeCommit_20150413.GetBranch"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Branch"
					]
				}
			}
		},
		{
			"displayName": "Repository Name",
			"name": "repositoryName",
			"type": "string",
			"default": "",
			"description": "The name of the repository that contains the branch for which you want to retrieve information.",
			"routing": {
				"send": {
					"property": "repositoryName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Branch"
					]
				}
			}
		},
		{
			"displayName": "Branch Name",
			"name": "branchName",
			"type": "string",
			"default": "",
			"description": "The name of the branch for which you want to retrieve information.",
			"routing": {
				"send": {
					"property": "branchName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Branch"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Branch"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=CodeCommit_20150413.GetComment",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Comment"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "CodeCommit_20150413.GetComment",
			"type": "options",
			"options": [
				{
					"name": "Code Commit 20150413 Get Comment",
					"value": "CodeCommit_20150413.GetComment"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Comment"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Comment Id",
			"name": "commentId",
			"type": "string",
			"default": "",
			"description": "The unique, system-generated ID of the comment. To get this ID, use <a>GetCommentsForComparedCommit</a> or <a>GetCommentsForPullRequest</a>.",
			"routing": {
				"send": {
					"property": "commentId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Comment"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Comment"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=CodeCommit_20150413.GetCommentReactions",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Comment Reactions"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "maxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Comment Reactions"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "nextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Comment Reactions"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "CodeCommit_20150413.GetCommentReactions",
			"type": "options",
			"options": [
				{
					"name": "Code Commit 20150413 Get Comment Reactions",
					"value": "CodeCommit_20150413.GetCommentReactions"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Comment Reactions"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Comment Id",
			"name": "commentId",
			"type": "string",
			"default": "",
			"description": "The ID of the comment for which you want to get reactions information.",
			"routing": {
				"send": {
					"property": "commentId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Comment Reactions"
					]
				}
			}
		},
		{
			"displayName": "Reaction User Arn",
			"name": "reactionUserArn",
			"type": "string",
			"default": "",
			"description": "Optional. The Amazon Resource Name (ARN) of the user or identity for which you want to get reaction information.",
			"routing": {
				"send": {
					"property": "reactionUserArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Comment Reactions"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"type": "string",
			"default": "",
			"description": "An enumeration token that, when provided in a request, returns the next batch of the results. ",
			"routing": {
				"send": {
					"property": "nextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Comment Reactions"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "maxResults",
			"type": "number",
			"default": 0,
			"description": "A non-zero, non-negative integer used to limit the number of returned results. The default is the same as the allowed maximum, 1,000.",
			"routing": {
				"send": {
					"property": "maxResults",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Comment Reactions"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Comment Reactions"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=CodeCommit_20150413.GetCommentsForComparedCommit",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Comments For Compared Commit"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "maxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Comments For Compared Commit"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "nextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Comments For Compared Commit"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "CodeCommit_20150413.GetCommentsForComparedCommit",
			"type": "options",
			"options": [
				{
					"name": "Code Commit 20150413 Get Comments For Compared Commit",
					"value": "CodeCommit_20150413.GetCommentsForComparedCommit"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Comments For Compared Commit"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Repository Name",
			"name": "repositoryName",
			"type": "string",
			"default": "",
			"description": "The name of the repository where you want to compare commits.",
			"routing": {
				"send": {
					"property": "repositoryName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Comments For Compared Commit"
					]
				}
			}
		},
		{
			"displayName": "Before Commit Id",
			"name": "beforeCommitId",
			"type": "string",
			"default": "",
			"description": "To establish the directionality of the comparison, the full commit ID of the before commit.",
			"routing": {
				"send": {
					"property": "beforeCommitId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Comments For Compared Commit"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "After Commit Id",
			"name": "afterCommitId",
			"type": "string",
			"default": "",
			"description": "To establish the directionality of the comparison, the full commit ID of the after commit.",
			"routing": {
				"send": {
					"property": "afterCommitId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Comments For Compared Commit"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"type": "string",
			"default": "",
			"description": "An enumeration token that when provided in a request, returns the next batch of the results. ",
			"routing": {
				"send": {
					"property": "nextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Comments For Compared Commit"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "maxResults",
			"type": "number",
			"default": 0,
			"description": "A non-zero, non-negative integer used to limit the number of returned results. The default is 100 comments, but you can configure up to 500.",
			"routing": {
				"send": {
					"property": "maxResults",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Comments For Compared Commit"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Comments For Compared Commit"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=CodeCommit_20150413.GetCommentsForPullRequest",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Comments For Pull Request"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "maxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Comments For Pull Request"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "nextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Comments For Pull Request"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "CodeCommit_20150413.GetCommentsForPullRequest",
			"type": "options",
			"options": [
				{
					"name": "Code Commit 20150413 Get Comments For Pull Request",
					"value": "CodeCommit_20150413.GetCommentsForPullRequest"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Comments For Pull Request"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Pull Request Id",
			"name": "pullRequestId",
			"type": "string",
			"default": "",
			"description": "The system-generated ID of the pull request. To get this ID, use <a>ListPullRequests</a>.",
			"routing": {
				"send": {
					"property": "pullRequestId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Comments For Pull Request"
					]
				}
			}
		},
		{
			"displayName": "Repository Name",
			"name": "repositoryName",
			"type": "string",
			"default": "",
			"description": "The name of the repository that contains the pull request.",
			"routing": {
				"send": {
					"property": "repositoryName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Comments For Pull Request"
					]
				}
			}
		},
		{
			"displayName": "Before Commit Id",
			"name": "beforeCommitId",
			"type": "string",
			"default": "",
			"description": "The full commit ID of the commit in the destination branch that was the tip of the branch at the time the pull request was created.",
			"routing": {
				"send": {
					"property": "beforeCommitId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Comments For Pull Request"
					]
				}
			}
		},
		{
			"displayName": "After Commit Id",
			"name": "afterCommitId",
			"type": "string",
			"default": "",
			"description": "The full commit ID of the commit in the source branch that was the tip of the branch at the time the comment was made.",
			"routing": {
				"send": {
					"property": "afterCommitId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Comments For Pull Request"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"type": "string",
			"default": "",
			"description": "An enumeration token that, when provided in a request, returns the next batch of the results.",
			"routing": {
				"send": {
					"property": "nextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Comments For Pull Request"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "maxResults",
			"type": "number",
			"default": 0,
			"description": "A non-zero, non-negative integer used to limit the number of returned results. The default is 100 comments. You can return up to 500 comments with a single request.",
			"routing": {
				"send": {
					"property": "maxResults",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Comments For Pull Request"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Comments For Pull Request"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=CodeCommit_20150413.GetCommit",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Commit"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "CodeCommit_20150413.GetCommit",
			"type": "options",
			"options": [
				{
					"name": "Code Commit 20150413 Get Commit",
					"value": "CodeCommit_20150413.GetCommit"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Commit"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Repository Name",
			"name": "repositoryName",
			"type": "string",
			"default": "",
			"description": "The name of the repository to which the commit was made.",
			"routing": {
				"send": {
					"property": "repositoryName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Commit"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Commit Id",
			"name": "commitId",
			"type": "string",
			"default": "",
			"description": "The commit ID. Commit IDs are the full SHA ID of the commit.",
			"routing": {
				"send": {
					"property": "commitId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Commit"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Commit"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=CodeCommit_20150413.GetDifferences",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Differences"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Differences"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Differences"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "CodeCommit_20150413.GetDifferences",
			"type": "options",
			"options": [
				{
					"name": "Code Commit 20150413 Get Differences",
					"value": "CodeCommit_20150413.GetDifferences"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Differences"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Repository Name",
			"name": "repositoryName",
			"type": "string",
			"default": "",
			"description": "The name of the repository where you want to get differences.",
			"routing": {
				"send": {
					"property": "repositoryName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Differences"
					]
				}
			}
		},
		{
			"displayName": "Before Commit Specifier",
			"name": "beforeCommitSpecifier",
			"type": "string",
			"default": "",
			"description": "The branch, tag, HEAD, or other fully qualified reference used to identify a commit (for example, the full commit ID). Optional. If not specified, all changes before the <code>afterCommitSpecifier</code> value are shown. If you do not use <code>beforeCommitSpecifier</code> in your request, consider limiting the results with <code>maxResults</code>.",
			"routing": {
				"send": {
					"property": "beforeCommitSpecifier",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Differences"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "After Commit Specifier",
			"name": "afterCommitSpecifier",
			"type": "string",
			"default": "",
			"description": "The branch, tag, HEAD, or other fully qualified reference used to identify a commit.",
			"routing": {
				"send": {
					"property": "afterCommitSpecifier",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Differences"
					]
				}
			}
		},
		{
			"displayName": "Before Path",
			"name": "beforePath",
			"type": "string",
			"default": "",
			"description": "The file path in which to check for differences. Limits the results to this path. Can also be used to specify the previous name of a directory or folder. If <code>beforePath</code> and <code>afterPath</code> are not specified, differences are shown for all paths.",
			"routing": {
				"send": {
					"property": "beforePath",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Differences"
					]
				}
			}
		},
		{
			"displayName": "After Path",
			"name": "afterPath",
			"type": "string",
			"default": "",
			"description": "The file path in which to check differences. Limits the results to this path. Can also be used to specify the changed name of a directory or folder, if it has changed. If not specified, differences are shown for all paths.",
			"routing": {
				"send": {
					"property": "afterPath",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Differences"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"type": "number",
			"default": 0,
			"description": "A non-zero, non-negative integer used to limit the number of returned results.",
			"routing": {
				"send": {
					"property": "MaxResults",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Differences"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"type": "string",
			"default": "",
			"description": "An enumeration token that, when provided in a request, returns the next batch of the results.",
			"routing": {
				"send": {
					"property": "NextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Differences"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Differences"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=CodeCommit_20150413.GetFile",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get File"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "CodeCommit_20150413.GetFile",
			"type": "options",
			"options": [
				{
					"name": "Code Commit 20150413 Get File",
					"value": "CodeCommit_20150413.GetFile"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get File"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Repository Name",
			"name": "repositoryName",
			"type": "string",
			"default": "",
			"description": "The name of the repository that contains the file.",
			"routing": {
				"send": {
					"property": "repositoryName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get File"
					]
				}
			}
		},
		{
			"displayName": "Commit Specifier",
			"name": "commitSpecifier",
			"type": "string",
			"default": "",
			"description": "The fully quaified reference that identifies the commit that contains the file. For example, you can specify a full commit ID, a tag, a branch name, or a reference such as refs/heads/master. If none is provided, the head commit is used.",
			"routing": {
				"send": {
					"property": "commitSpecifier",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get File"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "File Path",
			"name": "filePath",
			"type": "string",
			"default": "",
			"description": "The fully qualified path to the file, including the full name and extension of the file. For example, /examples/file.md is the fully qualified path to a file named file.md in a folder named examples.",
			"routing": {
				"send": {
					"property": "filePath",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get File"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get File"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=CodeCommit_20150413.GetFolder",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Folder"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "CodeCommit_20150413.GetFolder",
			"type": "options",
			"options": [
				{
					"name": "Code Commit 20150413 Get Folder",
					"value": "CodeCommit_20150413.GetFolder"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Folder"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Repository Name",
			"name": "repositoryName",
			"type": "string",
			"default": "",
			"description": "The name of the repository.",
			"routing": {
				"send": {
					"property": "repositoryName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Folder"
					]
				}
			}
		},
		{
			"displayName": "Commit Specifier",
			"name": "commitSpecifier",
			"type": "string",
			"default": "",
			"description": "A fully qualified reference used to identify a commit that contains the version of the folder's content to return. A fully qualified reference can be a commit ID, branch name, tag, or reference such as HEAD. If no specifier is provided, the folder content is returned as it exists in the HEAD commit.",
			"routing": {
				"send": {
					"property": "commitSpecifier",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Folder"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Folder Path",
			"name": "folderPath",
			"type": "string",
			"default": "",
			"description": "The fully qualified path to the folder whose contents are returned, including the folder name. For example, /examples is a fully-qualified path to a folder named examples that was created off of the root directory (/) of a repository. ",
			"routing": {
				"send": {
					"property": "folderPath",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Folder"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Folder"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=CodeCommit_20150413.GetMergeCommit",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Merge Commit"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "CodeCommit_20150413.GetMergeCommit",
			"type": "options",
			"options": [
				{
					"name": "Code Commit 20150413 Get Merge Commit",
					"value": "CodeCommit_20150413.GetMergeCommit"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Merge Commit"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Repository Name",
			"name": "repositoryName",
			"type": "string",
			"default": "",
			"description": "The name of the repository that contains the merge commit about which you want to get information.",
			"routing": {
				"send": {
					"property": "repositoryName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Merge Commit"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Source Commit Specifier",
			"name": "sourceCommitSpecifier",
			"type": "string",
			"default": "",
			"description": "The branch, tag, HEAD, or other fully qualified reference used to identify a commit (for example, a branch name or a full commit ID).",
			"routing": {
				"send": {
					"property": "sourceCommitSpecifier",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Merge Commit"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Destination Commit Specifier",
			"name": "destinationCommitSpecifier",
			"type": "string",
			"default": "",
			"description": "The branch, tag, HEAD, or other fully qualified reference used to identify a commit (for example, a branch name or a full commit ID).",
			"routing": {
				"send": {
					"property": "destinationCommitSpecifier",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Merge Commit"
					]
				}
			}
		},
		{
			"displayName": "Conflict Detail Level",
			"name": "conflictDetailLevel",
			"type": "options",
			"default": "FILE_LEVEL",
			"description": "The level of conflict detail to use. If unspecified, the default FILE_LEVEL is used, which returns a not-mergeable result if the same file has differences in both branches. If LINE_LEVEL is specified, a conflict is considered not mergeable if the same file in both branches has differences on the same line.",
			"options": [
				{
					"name": "FILE LEVEL",
					"value": "FILE_LEVEL"
				},
				{
					"name": "LINE LEVEL",
					"value": "LINE_LEVEL"
				}
			],
			"routing": {
				"send": {
					"property": "conflictDetailLevel",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Merge Commit"
					]
				}
			}
		},
		{
			"displayName": "Conflict Resolution Strategy",
			"name": "conflictResolutionStrategy",
			"type": "options",
			"default": "NONE",
			"description": "Specifies which branch to use when resolving conflicts, or whether to attempt automatically merging two versions of a file. The default is NONE, which requires any conflicts to be resolved manually before the merge operation is successful.",
			"options": [
				{
					"name": "NONE",
					"value": "NONE"
				},
				{
					"name": "ACCEPT SOURCE",
					"value": "ACCEPT_SOURCE"
				},
				{
					"name": "ACCEPT DESTINATION",
					"value": "ACCEPT_DESTINATION"
				},
				{
					"name": "AUTOMERGE",
					"value": "AUTOMERGE"
				}
			],
			"routing": {
				"send": {
					"property": "conflictResolutionStrategy",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Merge Commit"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Merge Commit"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=CodeCommit_20150413.GetMergeConflicts",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Merge Conflicts"
					]
				}
			}
		},
		{
			"displayName": "Max Conflict Files",
			"name": "maxConflictFiles",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxConflictFiles",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Merge Conflicts"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "nextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Merge Conflicts"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "CodeCommit_20150413.GetMergeConflicts",
			"type": "options",
			"options": [
				{
					"name": "Code Commit 20150413 Get Merge Conflicts",
					"value": "CodeCommit_20150413.GetMergeConflicts"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Merge Conflicts"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Repository Name",
			"name": "repositoryName",
			"type": "string",
			"default": "",
			"description": "The name of the repository where the pull request was created.",
			"routing": {
				"send": {
					"property": "repositoryName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Merge Conflicts"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Destination Commit Specifier",
			"name": "destinationCommitSpecifier",
			"type": "string",
			"default": "",
			"description": "The branch, tag, HEAD, or other fully qualified reference used to identify a commit (for example, a branch name or a full commit ID).",
			"routing": {
				"send": {
					"property": "destinationCommitSpecifier",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Merge Conflicts"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Source Commit Specifier",
			"name": "sourceCommitSpecifier",
			"type": "string",
			"default": "",
			"description": "The branch, tag, HEAD, or other fully qualified reference used to identify a commit (for example, a branch name or a full commit ID).",
			"routing": {
				"send": {
					"property": "sourceCommitSpecifier",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Merge Conflicts"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Merge Option",
			"name": "mergeOption",
			"type": "options",
			"default": "FAST_FORWARD_MERGE",
			"description": "The merge option or strategy you want to use to merge the code. ",
			"options": [
				{
					"name": "FAST FORWARD MERGE",
					"value": "FAST_FORWARD_MERGE"
				},
				{
					"name": "SQUASH MERGE",
					"value": "SQUASH_MERGE"
				},
				{
					"name": "THREE WAY MERGE",
					"value": "THREE_WAY_MERGE"
				}
			],
			"routing": {
				"send": {
					"property": "mergeOption",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Merge Conflicts"
					]
				}
			}
		},
		{
			"displayName": "Conflict Detail Level",
			"name": "conflictDetailLevel",
			"type": "options",
			"default": "FILE_LEVEL",
			"description": "The level of conflict detail to use. If unspecified, the default FILE_LEVEL is used, which returns a not-mergeable result if the same file has differences in both branches. If LINE_LEVEL is specified, a conflict is considered not mergeable if the same file in both branches has differences on the same line.",
			"options": [
				{
					"name": "FILE LEVEL",
					"value": "FILE_LEVEL"
				},
				{
					"name": "LINE LEVEL",
					"value": "LINE_LEVEL"
				}
			],
			"routing": {
				"send": {
					"property": "conflictDetailLevel",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Merge Conflicts"
					]
				}
			}
		},
		{
			"displayName": "Max Conflict Files",
			"name": "maxConflictFiles",
			"type": "number",
			"default": 0,
			"description": "The maximum number of files to include in the output.",
			"routing": {
				"send": {
					"property": "maxConflictFiles",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Merge Conflicts"
					]
				}
			}
		},
		{
			"displayName": "Conflict Resolution Strategy",
			"name": "conflictResolutionStrategy",
			"type": "options",
			"default": "NONE",
			"description": "Specifies which branch to use when resolving conflicts, or whether to attempt automatically merging two versions of a file. The default is NONE, which requires any conflicts to be resolved manually before the merge operation is successful.",
			"options": [
				{
					"name": "NONE",
					"value": "NONE"
				},
				{
					"name": "ACCEPT SOURCE",
					"value": "ACCEPT_SOURCE"
				},
				{
					"name": "ACCEPT DESTINATION",
					"value": "ACCEPT_DESTINATION"
				},
				{
					"name": "AUTOMERGE",
					"value": "AUTOMERGE"
				}
			],
			"routing": {
				"send": {
					"property": "conflictResolutionStrategy",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Merge Conflicts"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"type": "string",
			"default": "",
			"description": "An enumeration token that, when provided in a request, returns the next batch of the results.",
			"routing": {
				"send": {
					"property": "nextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Merge Conflicts"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Merge Conflicts"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=CodeCommit_20150413.GetMergeOptions",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Merge Options"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "CodeCommit_20150413.GetMergeOptions",
			"type": "options",
			"options": [
				{
					"name": "Code Commit 20150413 Get Merge Options",
					"value": "CodeCommit_20150413.GetMergeOptions"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Merge Options"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Repository Name",
			"name": "repositoryName",
			"type": "string",
			"default": "",
			"description": "The name of the repository that contains the commits about which you want to get merge options.",
			"routing": {
				"send": {
					"property": "repositoryName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Merge Options"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Source Commit Specifier",
			"name": "sourceCommitSpecifier",
			"type": "string",
			"default": "",
			"description": "The branch, tag, HEAD, or other fully qualified reference used to identify a commit (for example, a branch name or a full commit ID).",
			"routing": {
				"send": {
					"property": "sourceCommitSpecifier",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Merge Options"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Destination Commit Specifier",
			"name": "destinationCommitSpecifier",
			"type": "string",
			"default": "",
			"description": "The branch, tag, HEAD, or other fully qualified reference used to identify a commit (for example, a branch name or a full commit ID).",
			"routing": {
				"send": {
					"property": "destinationCommitSpecifier",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Merge Options"
					]
				}
			}
		},
		{
			"displayName": "Conflict Detail Level",
			"name": "conflictDetailLevel",
			"type": "options",
			"default": "FILE_LEVEL",
			"description": "The level of conflict detail to use. If unspecified, the default FILE_LEVEL is used, which returns a not-mergeable result if the same file has differences in both branches. If LINE_LEVEL is specified, a conflict is considered not mergeable if the same file in both branches has differences on the same line.",
			"options": [
				{
					"name": "FILE LEVEL",
					"value": "FILE_LEVEL"
				},
				{
					"name": "LINE LEVEL",
					"value": "LINE_LEVEL"
				}
			],
			"routing": {
				"send": {
					"property": "conflictDetailLevel",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Merge Options"
					]
				}
			}
		},
		{
			"displayName": "Conflict Resolution Strategy",
			"name": "conflictResolutionStrategy",
			"type": "options",
			"default": "NONE",
			"description": "Specifies which branch to use when resolving conflicts, or whether to attempt automatically merging two versions of a file. The default is NONE, which requires any conflicts to be resolved manually before the merge operation is successful.",
			"options": [
				{
					"name": "NONE",
					"value": "NONE"
				},
				{
					"name": "ACCEPT SOURCE",
					"value": "ACCEPT_SOURCE"
				},
				{
					"name": "ACCEPT DESTINATION",
					"value": "ACCEPT_DESTINATION"
				},
				{
					"name": "AUTOMERGE",
					"value": "AUTOMERGE"
				}
			],
			"routing": {
				"send": {
					"property": "conflictResolutionStrategy",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Merge Options"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Merge Options"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=CodeCommit_20150413.GetPullRequest",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Pull Request"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "CodeCommit_20150413.GetPullRequest",
			"type": "options",
			"options": [
				{
					"name": "Code Commit 20150413 Get Pull Request",
					"value": "CodeCommit_20150413.GetPullRequest"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Pull Request"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Pull Request Id",
			"name": "pullRequestId",
			"type": "string",
			"default": "",
			"description": "The system-generated ID of the pull request. To get this ID, use <a>ListPullRequests</a>.",
			"routing": {
				"send": {
					"property": "pullRequestId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Pull Request"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Pull Request"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=CodeCommit_20150413.GetPullRequestApprovalStates",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Pull Request Approval States"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "CodeCommit_20150413.GetPullRequestApprovalStates",
			"type": "options",
			"options": [
				{
					"name": "Code Commit 20150413 Get Pull Request Approval States",
					"value": "CodeCommit_20150413.GetPullRequestApprovalStates"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Pull Request Approval States"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Pull Request Id",
			"name": "pullRequestId",
			"type": "string",
			"default": "",
			"description": "The system-generated ID for the pull request.",
			"routing": {
				"send": {
					"property": "pullRequestId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Pull Request Approval States"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Revision Id",
			"name": "revisionId",
			"type": "string",
			"default": "",
			"description": "The system-generated ID for the pull request revision.",
			"routing": {
				"send": {
					"property": "revisionId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Pull Request Approval States"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Pull Request Approval States"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=CodeCommit_20150413.GetPullRequestOverrideState",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Pull Request Override State"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "CodeCommit_20150413.GetPullRequestOverrideState",
			"type": "options",
			"options": [
				{
					"name": "Code Commit 20150413 Get Pull Request Override State",
					"value": "CodeCommit_20150413.GetPullRequestOverrideState"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Pull Request Override State"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Pull Request Id",
			"name": "pullRequestId",
			"type": "string",
			"default": "",
			"description": "The ID of the pull request for which you want to get information about whether approval rules have been set aside (overridden).",
			"routing": {
				"send": {
					"property": "pullRequestId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Pull Request Override State"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Revision Id",
			"name": "revisionId",
			"type": "string",
			"default": "",
			"description": "The system-generated ID of the revision for the pull request. To retrieve the most recent revision ID, use <a>GetPullRequest</a>.",
			"routing": {
				"send": {
					"property": "revisionId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Pull Request Override State"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Pull Request Override State"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=CodeCommit_20150413.GetRepository",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Repository"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "CodeCommit_20150413.GetRepository",
			"type": "options",
			"options": [
				{
					"name": "Code Commit 20150413 Get Repository",
					"value": "CodeCommit_20150413.GetRepository"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Repository"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Repository Name",
			"name": "repositoryName",
			"type": "string",
			"default": "",
			"description": "The name of the repository to get information about.",
			"routing": {
				"send": {
					"property": "repositoryName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Repository"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Repository"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=CodeCommit_20150413.GetRepositoryTriggers",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Repository Triggers"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "CodeCommit_20150413.GetRepositoryTriggers",
			"type": "options",
			"options": [
				{
					"name": "Code Commit 20150413 Get Repository Triggers",
					"value": "CodeCommit_20150413.GetRepositoryTriggers"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Repository Triggers"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Repository Name",
			"name": "repositoryName",
			"type": "string",
			"default": "",
			"description": "The name of the repository for which the trigger is configured.",
			"routing": {
				"send": {
					"property": "repositoryName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Repository Triggers"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Repository Triggers"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=CodeCommit_20150413.ListApprovalRuleTemplates",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Approval Rule Templates"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "maxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Approval Rule Templates"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "nextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Approval Rule Templates"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "CodeCommit_20150413.ListApprovalRuleTemplates",
			"type": "options",
			"options": [
				{
					"name": "Code Commit 20150413 List Approval Rule Templates",
					"value": "CodeCommit_20150413.ListApprovalRuleTemplates"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Approval Rule Templates"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"type": "string",
			"default": "",
			"description": "An enumeration token that, when provided in a request, returns the next batch of the results.",
			"routing": {
				"send": {
					"property": "nextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Approval Rule Templates"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "maxResults",
			"type": "number",
			"default": 0,
			"description": "A non-zero, non-negative integer used to limit the number of returned results.",
			"routing": {
				"send": {
					"property": "maxResults",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Approval Rule Templates"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Approval Rule Templates"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=CodeCommit_20150413.ListAssociatedApprovalRuleTemplatesForRepository",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Associated Approval Rule Templates For Repository"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "maxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Associated Approval Rule Templates For Repository"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "nextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Associated Approval Rule Templates For Repository"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "CodeCommit_20150413.ListAssociatedApprovalRuleTemplatesForRepository",
			"type": "options",
			"options": [
				{
					"name": "Code Commit 20150413 List Associated Approval Rule Templates For Repository",
					"value": "CodeCommit_20150413.ListAssociatedApprovalRuleTemplatesForRepository"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Associated Approval Rule Templates For Repository"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Repository Name",
			"name": "repositoryName",
			"type": "string",
			"default": "",
			"description": "The name of the repository for which you want to list all associated approval rule templates.",
			"routing": {
				"send": {
					"property": "repositoryName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Associated Approval Rule Templates For Repository"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"type": "string",
			"default": "",
			"description": "An enumeration token that, when provided in a request, returns the next batch of the results.",
			"routing": {
				"send": {
					"property": "nextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Associated Approval Rule Templates For Repository"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "maxResults",
			"type": "number",
			"default": 0,
			"description": "A non-zero, non-negative integer used to limit the number of returned results.",
			"routing": {
				"send": {
					"property": "maxResults",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Associated Approval Rule Templates For Repository"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Associated Approval Rule Templates For Repository"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=CodeCommit_20150413.ListBranches",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Branches"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "nextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Branches"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "CodeCommit_20150413.ListBranches",
			"type": "options",
			"options": [
				{
					"name": "Code Commit 20150413 List Branches",
					"value": "CodeCommit_20150413.ListBranches"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Branches"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Repository Name",
			"name": "repositoryName",
			"type": "string",
			"default": "",
			"description": "The name of the repository that contains the branches.",
			"routing": {
				"send": {
					"property": "repositoryName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Branches"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"type": "string",
			"default": "",
			"description": "An enumeration token that allows the operation to batch the results.",
			"routing": {
				"send": {
					"property": "nextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Branches"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Branches"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=CodeCommit_20150413.ListPullRequests",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Pull Requests"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "maxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Pull Requests"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "nextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Pull Requests"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "CodeCommit_20150413.ListPullRequests",
			"type": "options",
			"options": [
				{
					"name": "Code Commit 20150413 List Pull Requests",
					"value": "CodeCommit_20150413.ListPullRequests"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Pull Requests"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Repository Name",
			"name": "repositoryName",
			"type": "string",
			"default": "",
			"description": "The name of the repository for which you want to list pull requests.",
			"routing": {
				"send": {
					"property": "repositoryName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Pull Requests"
					]
				}
			}
		},
		{
			"displayName": "Author Arn",
			"name": "authorArn",
			"type": "string",
			"default": "",
			"description": "Optional. The Amazon Resource Name (ARN) of the user who created the pull request. If used, this filters the results to pull requests created by that user.",
			"routing": {
				"send": {
					"property": "authorArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Pull Requests"
					]
				}
			}
		},
		{
			"displayName": "Pull Request Status",
			"name": "pullRequestStatus",
			"type": "options",
			"default": "OPEN",
			"description": "Optional. The status of the pull request. If used, this refines the results to the pull requests that match the specified status.",
			"options": [
				{
					"name": "OPEN",
					"value": "OPEN"
				},
				{
					"name": "CLOSED",
					"value": "CLOSED"
				}
			],
			"routing": {
				"send": {
					"property": "pullRequestStatus",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Pull Requests"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"type": "string",
			"default": "",
			"description": "An enumeration token that, when provided in a request, returns the next batch of the results.",
			"routing": {
				"send": {
					"property": "nextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Pull Requests"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "maxResults",
			"type": "number",
			"default": 0,
			"description": "A non-zero, non-negative integer used to limit the number of returned results.",
			"routing": {
				"send": {
					"property": "maxResults",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Pull Requests"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Pull Requests"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=CodeCommit_20150413.ListRepositories",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Repositories"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "nextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Repositories"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "CodeCommit_20150413.ListRepositories",
			"type": "options",
			"options": [
				{
					"name": "Code Commit 20150413 List Repositories",
					"value": "CodeCommit_20150413.ListRepositories"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Repositories"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"type": "string",
			"default": "",
			"description": "An enumeration token that allows the operation to batch the results of the operation. Batch sizes are 1,000 for list repository operations. When the client sends the token back to AWS CodeCommit, another page of 1,000 records is retrieved.",
			"routing": {
				"send": {
					"property": "nextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Repositories"
					]
				}
			}
		},
		{
			"displayName": "Sort By",
			"name": "sortBy",
			"type": "options",
			"default": "repositoryName",
			"description": "The criteria used to sort the results of a list repositories operation.",
			"options": [
				{
					"name": "Repository Name",
					"value": "repositoryName"
				},
				{
					"name": "Last Modified Date",
					"value": "lastModifiedDate"
				}
			],
			"routing": {
				"send": {
					"property": "sortBy",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Repositories"
					]
				}
			}
		},
		{
			"displayName": "Order",
			"name": "order",
			"type": "options",
			"default": "ascending",
			"description": "The order in which to sort the results of a list repositories operation.",
			"options": [
				{
					"name": "Ascending",
					"value": "ascending"
				},
				{
					"name": "Descending",
					"value": "descending"
				}
			],
			"routing": {
				"send": {
					"property": "order",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Repositories"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Repositories"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=CodeCommit_20150413.ListRepositoriesForApprovalRuleTemplate",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Repositories For Approval Rule Template"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "maxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Repositories For Approval Rule Template"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "nextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Repositories For Approval Rule Template"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "CodeCommit_20150413.ListRepositoriesForApprovalRuleTemplate",
			"type": "options",
			"options": [
				{
					"name": "Code Commit 20150413 List Repositories For Approval Rule Template",
					"value": "CodeCommit_20150413.ListRepositoriesForApprovalRuleTemplate"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Repositories For Approval Rule Template"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Approval Rule Template Name",
			"name": "approvalRuleTemplateName",
			"type": "string",
			"default": "",
			"description": "The name of the approval rule template for which you want to list repositories that are associated with that template.",
			"routing": {
				"send": {
					"property": "approvalRuleTemplateName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Repositories For Approval Rule Template"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"type": "string",
			"default": "",
			"description": "An enumeration token that, when provided in a request, returns the next batch of the results.",
			"routing": {
				"send": {
					"property": "nextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Repositories For Approval Rule Template"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "maxResults",
			"type": "number",
			"default": 0,
			"description": "A non-zero, non-negative integer used to limit the number of returned results.",
			"routing": {
				"send": {
					"property": "maxResults",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Repositories For Approval Rule Template"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Repositories For Approval Rule Template"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=CodeCommit_20150413.ListTagsForResource",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Tags For Resource"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "CodeCommit_20150413.ListTagsForResource",
			"type": "options",
			"options": [
				{
					"name": "Code Commit 20150413 List Tags For Resource",
					"value": "CodeCommit_20150413.ListTagsForResource"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Tags For Resource"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Resource Arn",
			"name": "resourceArn",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) of the resource for which you want to get information about tags, if any.",
			"routing": {
				"send": {
					"property": "resourceArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Tags For Resource"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"type": "string",
			"default": "",
			"description": "An enumeration token that, when provided in a request, returns the next batch of the results.",
			"routing": {
				"send": {
					"property": "nextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Tags For Resource"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Tags For Resource"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=CodeCommit_20150413.MergeBranchesByFastForward",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Merge Branches By Fast Forward"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "CodeCommit_20150413.MergeBranchesByFastForward",
			"type": "options",
			"options": [
				{
					"name": "Code Commit 20150413 Merge Branches By Fast Forward",
					"value": "CodeCommit_20150413.MergeBranchesByFastForward"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Merge Branches By Fast Forward"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Repository Name",
			"name": "repositoryName",
			"type": "string",
			"default": "",
			"description": "The name of the repository where you want to merge two branches.",
			"routing": {
				"send": {
					"property": "repositoryName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Merge Branches By Fast Forward"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Source Commit Specifier",
			"name": "sourceCommitSpecifier",
			"type": "string",
			"default": "",
			"description": "The branch, tag, HEAD, or other fully qualified reference used to identify a commit (for example, a branch name or a full commit ID).",
			"routing": {
				"send": {
					"property": "sourceCommitSpecifier",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Merge Branches By Fast Forward"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Destination Commit Specifier",
			"name": "destinationCommitSpecifier",
			"type": "string",
			"default": "",
			"description": "The branch, tag, HEAD, or other fully qualified reference used to identify a commit (for example, a branch name or a full commit ID).",
			"routing": {
				"send": {
					"property": "destinationCommitSpecifier",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Merge Branches By Fast Forward"
					]
				}
			}
		},
		{
			"displayName": "Target Branch",
			"name": "targetBranch",
			"type": "string",
			"default": "",
			"description": "The branch where the merge is applied.",
			"routing": {
				"send": {
					"property": "targetBranch",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Merge Branches By Fast Forward"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Merge Branches By Fast Forward"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=CodeCommit_20150413.MergeBranchesBySquash",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Merge Branches By Squash"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "CodeCommit_20150413.MergeBranchesBySquash",
			"type": "options",
			"options": [
				{
					"name": "Code Commit 20150413 Merge Branches By Squash",
					"value": "CodeCommit_20150413.MergeBranchesBySquash"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Merge Branches By Squash"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Repository Name",
			"name": "repositoryName",
			"type": "string",
			"default": "",
			"description": "The name of the repository where you want to merge two branches.",
			"routing": {
				"send": {
					"property": "repositoryName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Merge Branches By Squash"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Source Commit Specifier",
			"name": "sourceCommitSpecifier",
			"type": "string",
			"default": "",
			"description": "The branch, tag, HEAD, or other fully qualified reference used to identify a commit (for example, a branch name or a full commit ID).",
			"routing": {
				"send": {
					"property": "sourceCommitSpecifier",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Merge Branches By Squash"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Destination Commit Specifier",
			"name": "destinationCommitSpecifier",
			"type": "string",
			"default": "",
			"description": "The branch, tag, HEAD, or other fully qualified reference used to identify a commit (for example, a branch name or a full commit ID).",
			"routing": {
				"send": {
					"property": "destinationCommitSpecifier",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Merge Branches By Squash"
					]
				}
			}
		},
		{
			"displayName": "Target Branch",
			"name": "targetBranch",
			"type": "string",
			"default": "",
			"description": "The branch where the merge is applied. ",
			"routing": {
				"send": {
					"property": "targetBranch",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Merge Branches By Squash"
					]
				}
			}
		},
		{
			"displayName": "Conflict Detail Level",
			"name": "conflictDetailLevel",
			"type": "options",
			"default": "FILE_LEVEL",
			"description": "The level of conflict detail to use. If unspecified, the default FILE_LEVEL is used, which returns a not-mergeable result if the same file has differences in both branches. If LINE_LEVEL is specified, a conflict is considered not mergeable if the same file in both branches has differences on the same line.",
			"options": [
				{
					"name": "FILE LEVEL",
					"value": "FILE_LEVEL"
				},
				{
					"name": "LINE LEVEL",
					"value": "LINE_LEVEL"
				}
			],
			"routing": {
				"send": {
					"property": "conflictDetailLevel",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Merge Branches By Squash"
					]
				}
			}
		},
		{
			"displayName": "Conflict Resolution Strategy",
			"name": "conflictResolutionStrategy",
			"type": "options",
			"default": "NONE",
			"description": "Specifies which branch to use when resolving conflicts, or whether to attempt automatically merging two versions of a file. The default is NONE, which requires any conflicts to be resolved manually before the merge operation is successful.",
			"options": [
				{
					"name": "NONE",
					"value": "NONE"
				},
				{
					"name": "ACCEPT SOURCE",
					"value": "ACCEPT_SOURCE"
				},
				{
					"name": "ACCEPT DESTINATION",
					"value": "ACCEPT_DESTINATION"
				},
				{
					"name": "AUTOMERGE",
					"value": "AUTOMERGE"
				}
			],
			"routing": {
				"send": {
					"property": "conflictResolutionStrategy",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Merge Branches By Squash"
					]
				}
			}
		},
		{
			"displayName": "Author Name",
			"name": "authorName",
			"type": "string",
			"default": "",
			"description": "The name of the author who created the commit. This information is used as both the author and committer for the commit.",
			"routing": {
				"send": {
					"property": "authorName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Merge Branches By Squash"
					]
				}
			}
		},
		{
			"displayName": "Email",
			"name": "email",
			"type": "string",
			"default": "",
			"description": "The email address of the person merging the branches. This information is used in the commit information for the merge.",
			"routing": {
				"send": {
					"property": "email",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Merge Branches By Squash"
					]
				}
			}
		},
		{
			"displayName": "Commit Message",
			"name": "commitMessage",
			"type": "string",
			"default": "",
			"description": "The commit message for the merge.",
			"routing": {
				"send": {
					"property": "commitMessage",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Merge Branches By Squash"
					]
				}
			}
		},
		{
			"displayName": "Keep Empty Folders",
			"name": "keepEmptyFolders",
			"type": "boolean",
			"default": true,
			"description": "If the commit contains deletions, whether to keep a folder or folder structure if the changes leave the folders empty. If this is specified as true, a .gitkeep file is created for empty folders. The default is false.",
			"routing": {
				"send": {
					"property": "keepEmptyFolders",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Merge Branches By Squash"
					]
				}
			}
		},
		{
			"displayName": "Conflict Resolution",
			"name": "conflictResolution",
			"type": "json",
			"default": "{\n  \"replaceContents\": [\n    {\n      \"filePath\": {},\n      \"replacementType\": {},\n      \"content\": {},\n      \"fileMode\": {}\n    }\n  ],\n  \"deleteFiles\": {},\n  \"setFileModes\": {}\n}",
			"description": "If AUTOMERGE is the conflict resolution strategy, a list of inputs to use when resolving conflicts during a merge.",
			"routing": {
				"send": {
					"property": "conflictResolution",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Merge Branches By Squash"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Merge Branches By Squash"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=CodeCommit_20150413.MergeBranchesByThreeWay",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Merge Branches By Three Way"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "CodeCommit_20150413.MergeBranchesByThreeWay",
			"type": "options",
			"options": [
				{
					"name": "Code Commit 20150413 Merge Branches By Three Way",
					"value": "CodeCommit_20150413.MergeBranchesByThreeWay"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Merge Branches By Three Way"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Repository Name",
			"name": "repositoryName",
			"type": "string",
			"default": "",
			"description": "The name of the repository where you want to merge two branches.",
			"routing": {
				"send": {
					"property": "repositoryName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Merge Branches By Three Way"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Source Commit Specifier",
			"name": "sourceCommitSpecifier",
			"type": "string",
			"default": "",
			"description": "The branch, tag, HEAD, or other fully qualified reference used to identify a commit (for example, a branch name or a full commit ID).",
			"routing": {
				"send": {
					"property": "sourceCommitSpecifier",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Merge Branches By Three Way"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Destination Commit Specifier",
			"name": "destinationCommitSpecifier",
			"type": "string",
			"default": "",
			"description": "The branch, tag, HEAD, or other fully qualified reference used to identify a commit (for example, a branch name or a full commit ID).",
			"routing": {
				"send": {
					"property": "destinationCommitSpecifier",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Merge Branches By Three Way"
					]
				}
			}
		},
		{
			"displayName": "Target Branch",
			"name": "targetBranch",
			"type": "string",
			"default": "",
			"description": "The branch where the merge is applied. ",
			"routing": {
				"send": {
					"property": "targetBranch",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Merge Branches By Three Way"
					]
				}
			}
		},
		{
			"displayName": "Conflict Detail Level",
			"name": "conflictDetailLevel",
			"type": "options",
			"default": "FILE_LEVEL",
			"description": "The level of conflict detail to use. If unspecified, the default FILE_LEVEL is used, which returns a not-mergeable result if the same file has differences in both branches. If LINE_LEVEL is specified, a conflict is considered not mergeable if the same file in both branches has differences on the same line.",
			"options": [
				{
					"name": "FILE LEVEL",
					"value": "FILE_LEVEL"
				},
				{
					"name": "LINE LEVEL",
					"value": "LINE_LEVEL"
				}
			],
			"routing": {
				"send": {
					"property": "conflictDetailLevel",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Merge Branches By Three Way"
					]
				}
			}
		},
		{
			"displayName": "Conflict Resolution Strategy",
			"name": "conflictResolutionStrategy",
			"type": "options",
			"default": "NONE",
			"description": "Specifies which branch to use when resolving conflicts, or whether to attempt automatically merging two versions of a file. The default is NONE, which requires any conflicts to be resolved manually before the merge operation is successful.",
			"options": [
				{
					"name": "NONE",
					"value": "NONE"
				},
				{
					"name": "ACCEPT SOURCE",
					"value": "ACCEPT_SOURCE"
				},
				{
					"name": "ACCEPT DESTINATION",
					"value": "ACCEPT_DESTINATION"
				},
				{
					"name": "AUTOMERGE",
					"value": "AUTOMERGE"
				}
			],
			"routing": {
				"send": {
					"property": "conflictResolutionStrategy",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Merge Branches By Three Way"
					]
				}
			}
		},
		{
			"displayName": "Author Name",
			"name": "authorName",
			"type": "string",
			"default": "",
			"description": "The name of the author who created the commit. This information is used as both the author and committer for the commit.",
			"routing": {
				"send": {
					"property": "authorName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Merge Branches By Three Way"
					]
				}
			}
		},
		{
			"displayName": "Email",
			"name": "email",
			"type": "string",
			"default": "",
			"description": "The email address of the person merging the branches. This information is used in the commit information for the merge.",
			"routing": {
				"send": {
					"property": "email",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Merge Branches By Three Way"
					]
				}
			}
		},
		{
			"displayName": "Commit Message",
			"name": "commitMessage",
			"type": "string",
			"default": "",
			"description": "The commit message to include in the commit information for the merge.",
			"routing": {
				"send": {
					"property": "commitMessage",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Merge Branches By Three Way"
					]
				}
			}
		},
		{
			"displayName": "Keep Empty Folders",
			"name": "keepEmptyFolders",
			"type": "boolean",
			"default": true,
			"description": "If the commit contains deletions, whether to keep a folder or folder structure if the changes leave the folders empty. If true, a .gitkeep file is created for empty folders. The default is false.",
			"routing": {
				"send": {
					"property": "keepEmptyFolders",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Merge Branches By Three Way"
					]
				}
			}
		},
		{
			"displayName": "Conflict Resolution",
			"name": "conflictResolution",
			"type": "json",
			"default": "{\n  \"replaceContents\": [\n    {\n      \"filePath\": {},\n      \"replacementType\": {},\n      \"content\": {},\n      \"fileMode\": {}\n    }\n  ],\n  \"deleteFiles\": {},\n  \"setFileModes\": {}\n}",
			"description": "If AUTOMERGE is the conflict resolution strategy, a list of inputs to use when resolving conflicts during a merge.",
			"routing": {
				"send": {
					"property": "conflictResolution",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Merge Branches By Three Way"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Merge Branches By Three Way"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=CodeCommit_20150413.MergePullRequestByFastForward",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Merge Pull Request By Fast Forward"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "CodeCommit_20150413.MergePullRequestByFastForward",
			"type": "options",
			"options": [
				{
					"name": "Code Commit 20150413 Merge Pull Request By Fast Forward",
					"value": "CodeCommit_20150413.MergePullRequestByFastForward"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Merge Pull Request By Fast Forward"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Pull Request Id",
			"name": "pullRequestId",
			"type": "string",
			"default": "",
			"description": "The system-generated ID of the pull request. To get this ID, use <a>ListPullRequests</a>.",
			"routing": {
				"send": {
					"property": "pullRequestId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Merge Pull Request By Fast Forward"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Repository Name",
			"name": "repositoryName",
			"type": "string",
			"default": "",
			"description": "The name of the repository where the pull request was created.",
			"routing": {
				"send": {
					"property": "repositoryName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Merge Pull Request By Fast Forward"
					]
				}
			}
		},
		{
			"displayName": "Source Commit Id",
			"name": "sourceCommitId",
			"type": "string",
			"default": "",
			"description": "The full commit ID of the original or updated commit in the pull request source branch. Pass this value if you want an exception thrown if the current commit ID of the tip of the source branch does not match this commit ID.",
			"routing": {
				"send": {
					"property": "sourceCommitId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Merge Pull Request By Fast Forward"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Merge Pull Request By Fast Forward"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=CodeCommit_20150413.MergePullRequestBySquash",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Merge Pull Request By Squash"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "CodeCommit_20150413.MergePullRequestBySquash",
			"type": "options",
			"options": [
				{
					"name": "Code Commit 20150413 Merge Pull Request By Squash",
					"value": "CodeCommit_20150413.MergePullRequestBySquash"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Merge Pull Request By Squash"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Pull Request Id",
			"name": "pullRequestId",
			"type": "string",
			"default": "",
			"description": "The system-generated ID of the pull request. To get this ID, use <a>ListPullRequests</a>.",
			"routing": {
				"send": {
					"property": "pullRequestId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Merge Pull Request By Squash"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Repository Name",
			"name": "repositoryName",
			"type": "string",
			"default": "",
			"description": "The name of the repository where the pull request was created.",
			"routing": {
				"send": {
					"property": "repositoryName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Merge Pull Request By Squash"
					]
				}
			}
		},
		{
			"displayName": "Source Commit Id",
			"name": "sourceCommitId",
			"type": "string",
			"default": "",
			"description": "The full commit ID of the original or updated commit in the pull request source branch. Pass this value if you want an exception thrown if the current commit ID of the tip of the source branch does not match this commit ID.",
			"routing": {
				"send": {
					"property": "sourceCommitId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Merge Pull Request By Squash"
					]
				}
			}
		},
		{
			"displayName": "Conflict Detail Level",
			"name": "conflictDetailLevel",
			"type": "options",
			"default": "FILE_LEVEL",
			"description": "The level of conflict detail to use. If unspecified, the default FILE_LEVEL is used, which returns a not-mergeable result if the same file has differences in both branches. If LINE_LEVEL is specified, a conflict is considered not mergeable if the same file in both branches has differences on the same line.",
			"options": [
				{
					"name": "FILE LEVEL",
					"value": "FILE_LEVEL"
				},
				{
					"name": "LINE LEVEL",
					"value": "LINE_LEVEL"
				}
			],
			"routing": {
				"send": {
					"property": "conflictDetailLevel",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Merge Pull Request By Squash"
					]
				}
			}
		},
		{
			"displayName": "Conflict Resolution Strategy",
			"name": "conflictResolutionStrategy",
			"type": "options",
			"default": "NONE",
			"description": "Specifies which branch to use when resolving conflicts, or whether to attempt automatically merging two versions of a file. The default is NONE, which requires any conflicts to be resolved manually before the merge operation is successful.",
			"options": [
				{
					"name": "NONE",
					"value": "NONE"
				},
				{
					"name": "ACCEPT SOURCE",
					"value": "ACCEPT_SOURCE"
				},
				{
					"name": "ACCEPT DESTINATION",
					"value": "ACCEPT_DESTINATION"
				},
				{
					"name": "AUTOMERGE",
					"value": "AUTOMERGE"
				}
			],
			"routing": {
				"send": {
					"property": "conflictResolutionStrategy",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Merge Pull Request By Squash"
					]
				}
			}
		},
		{
			"displayName": "Commit Message",
			"name": "commitMessage",
			"type": "string",
			"default": "",
			"description": "The commit message to include in the commit information for the merge.",
			"routing": {
				"send": {
					"property": "commitMessage",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Merge Pull Request By Squash"
					]
				}
			}
		},
		{
			"displayName": "Author Name",
			"name": "authorName",
			"type": "string",
			"default": "",
			"description": "The name of the author who created the commit. This information is used as both the author and committer for the commit.",
			"routing": {
				"send": {
					"property": "authorName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Merge Pull Request By Squash"
					]
				}
			}
		},
		{
			"displayName": "Email",
			"name": "email",
			"type": "string",
			"default": "",
			"description": "The email address of the person merging the branches. This information is used in the commit information for the merge.",
			"routing": {
				"send": {
					"property": "email",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Merge Pull Request By Squash"
					]
				}
			}
		},
		{
			"displayName": "Keep Empty Folders",
			"name": "keepEmptyFolders",
			"type": "boolean",
			"default": true,
			"description": "If the commit contains deletions, whether to keep a folder or folder structure if the changes leave the folders empty. If true, a .gitkeep file is created for empty folders. The default is false.",
			"routing": {
				"send": {
					"property": "keepEmptyFolders",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Merge Pull Request By Squash"
					]
				}
			}
		},
		{
			"displayName": "Conflict Resolution",
			"name": "conflictResolution",
			"type": "json",
			"default": "{\n  \"replaceContents\": [\n    {\n      \"filePath\": {},\n      \"replacementType\": {},\n      \"content\": {},\n      \"fileMode\": {}\n    }\n  ],\n  \"deleteFiles\": {},\n  \"setFileModes\": {}\n}",
			"description": "If AUTOMERGE is the conflict resolution strategy, a list of inputs to use when resolving conflicts during a merge.",
			"routing": {
				"send": {
					"property": "conflictResolution",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Merge Pull Request By Squash"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Merge Pull Request By Squash"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=CodeCommit_20150413.MergePullRequestByThreeWay",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Merge Pull Request By Three Way"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "CodeCommit_20150413.MergePullRequestByThreeWay",
			"type": "options",
			"options": [
				{
					"name": "Code Commit 20150413 Merge Pull Request By Three Way",
					"value": "CodeCommit_20150413.MergePullRequestByThreeWay"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Merge Pull Request By Three Way"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Pull Request Id",
			"name": "pullRequestId",
			"type": "string",
			"default": "",
			"description": "The system-generated ID of the pull request. To get this ID, use <a>ListPullRequests</a>.",
			"routing": {
				"send": {
					"property": "pullRequestId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Merge Pull Request By Three Way"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Repository Name",
			"name": "repositoryName",
			"type": "string",
			"default": "",
			"description": "The name of the repository where the pull request was created.",
			"routing": {
				"send": {
					"property": "repositoryName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Merge Pull Request By Three Way"
					]
				}
			}
		},
		{
			"displayName": "Source Commit Id",
			"name": "sourceCommitId",
			"type": "string",
			"default": "",
			"description": "The full commit ID of the original or updated commit in the pull request source branch. Pass this value if you want an exception thrown if the current commit ID of the tip of the source branch does not match this commit ID.",
			"routing": {
				"send": {
					"property": "sourceCommitId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Merge Pull Request By Three Way"
					]
				}
			}
		},
		{
			"displayName": "Conflict Detail Level",
			"name": "conflictDetailLevel",
			"type": "options",
			"default": "FILE_LEVEL",
			"description": "The level of conflict detail to use. If unspecified, the default FILE_LEVEL is used, which returns a not-mergeable result if the same file has differences in both branches. If LINE_LEVEL is specified, a conflict is considered not mergeable if the same file in both branches has differences on the same line.",
			"options": [
				{
					"name": "FILE LEVEL",
					"value": "FILE_LEVEL"
				},
				{
					"name": "LINE LEVEL",
					"value": "LINE_LEVEL"
				}
			],
			"routing": {
				"send": {
					"property": "conflictDetailLevel",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Merge Pull Request By Three Way"
					]
				}
			}
		},
		{
			"displayName": "Conflict Resolution Strategy",
			"name": "conflictResolutionStrategy",
			"type": "options",
			"default": "NONE",
			"description": "Specifies which branch to use when resolving conflicts, or whether to attempt automatically merging two versions of a file. The default is NONE, which requires any conflicts to be resolved manually before the merge operation is successful.",
			"options": [
				{
					"name": "NONE",
					"value": "NONE"
				},
				{
					"name": "ACCEPT SOURCE",
					"value": "ACCEPT_SOURCE"
				},
				{
					"name": "ACCEPT DESTINATION",
					"value": "ACCEPT_DESTINATION"
				},
				{
					"name": "AUTOMERGE",
					"value": "AUTOMERGE"
				}
			],
			"routing": {
				"send": {
					"property": "conflictResolutionStrategy",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Merge Pull Request By Three Way"
					]
				}
			}
		},
		{
			"displayName": "Commit Message",
			"name": "commitMessage",
			"type": "string",
			"default": "",
			"description": "The commit message to include in the commit information for the merge.",
			"routing": {
				"send": {
					"property": "commitMessage",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Merge Pull Request By Three Way"
					]
				}
			}
		},
		{
			"displayName": "Author Name",
			"name": "authorName",
			"type": "string",
			"default": "",
			"description": "The name of the author who created the commit. This information is used as both the author and committer for the commit.",
			"routing": {
				"send": {
					"property": "authorName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Merge Pull Request By Three Way"
					]
				}
			}
		},
		{
			"displayName": "Email",
			"name": "email",
			"type": "string",
			"default": "",
			"description": "The email address of the person merging the branches. This information is used in the commit information for the merge.",
			"routing": {
				"send": {
					"property": "email",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Merge Pull Request By Three Way"
					]
				}
			}
		},
		{
			"displayName": "Keep Empty Folders",
			"name": "keepEmptyFolders",
			"type": "boolean",
			"default": true,
			"description": "If the commit contains deletions, whether to keep a folder or folder structure if the changes leave the folders empty. If true, a .gitkeep file is created for empty folders. The default is false.",
			"routing": {
				"send": {
					"property": "keepEmptyFolders",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Merge Pull Request By Three Way"
					]
				}
			}
		},
		{
			"displayName": "Conflict Resolution",
			"name": "conflictResolution",
			"type": "json",
			"default": "{\n  \"replaceContents\": [\n    {\n      \"filePath\": {},\n      \"replacementType\": {},\n      \"content\": {},\n      \"fileMode\": {}\n    }\n  ],\n  \"deleteFiles\": {},\n  \"setFileModes\": {}\n}",
			"description": "If AUTOMERGE is the conflict resolution strategy, a list of inputs to use when resolving conflicts during a merge.",
			"routing": {
				"send": {
					"property": "conflictResolution",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Merge Pull Request By Three Way"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Merge Pull Request By Three Way"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=CodeCommit_20150413.OverridePullRequestApprovalRules",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Override Pull Request Approval Rules"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "CodeCommit_20150413.OverridePullRequestApprovalRules",
			"type": "options",
			"options": [
				{
					"name": "Code Commit 20150413 Override Pull Request Approval Rules",
					"value": "CodeCommit_20150413.OverridePullRequestApprovalRules"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Override Pull Request Approval Rules"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Pull Request Id",
			"name": "pullRequestId",
			"type": "string",
			"default": "",
			"description": "The system-generated ID of the pull request for which you want to override all approval rule requirements. To get this information, use <a>GetPullRequest</a>.",
			"routing": {
				"send": {
					"property": "pullRequestId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Override Pull Request Approval Rules"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Revision Id",
			"name": "revisionId",
			"type": "string",
			"default": "",
			"description": "The system-generated ID of the most recent revision of the pull request. You cannot override approval rules for anything but the most recent revision of a pull request. To get the revision ID, use GetPullRequest.",
			"routing": {
				"send": {
					"property": "revisionId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Override Pull Request Approval Rules"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Override Status",
			"name": "overrideStatus",
			"type": "options",
			"default": "OVERRIDE",
			"description": "Whether you want to set aside approval rule requirements for the pull request (OVERRIDE) or revoke a previous override and apply approval rule requirements (REVOKE). REVOKE status is not stored.",
			"options": [
				{
					"name": "OVERRIDE",
					"value": "OVERRIDE"
				},
				{
					"name": "REVOKE",
					"value": "REVOKE"
				}
			],
			"routing": {
				"send": {
					"property": "overrideStatus",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Override Pull Request Approval Rules"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Override Pull Request Approval Rules"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=CodeCommit_20150413.PostCommentForComparedCommit",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Post Comment For Compared Commit"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "CodeCommit_20150413.PostCommentForComparedCommit",
			"type": "options",
			"options": [
				{
					"name": "Code Commit 20150413 Post Comment For Compared Commit",
					"value": "CodeCommit_20150413.PostCommentForComparedCommit"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Post Comment For Compared Commit"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Repository Name",
			"name": "repositoryName",
			"type": "string",
			"default": "",
			"description": "The name of the repository where you want to post a comment on the comparison between commits.",
			"routing": {
				"send": {
					"property": "repositoryName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Post Comment For Compared Commit"
					]
				}
			}
		},
		{
			"displayName": "Before Commit Id",
			"name": "beforeCommitId",
			"type": "string",
			"default": "",
			"description": "To establish the directionality of the comparison, the full commit ID of the before commit. Required for commenting on any commit unless that commit is the initial commit.",
			"routing": {
				"send": {
					"property": "beforeCommitId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Post Comment For Compared Commit"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "After Commit Id",
			"name": "afterCommitId",
			"type": "string",
			"default": "",
			"description": "To establish the directionality of the comparison, the full commit ID of the after commit.",
			"routing": {
				"send": {
					"property": "afterCommitId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Post Comment For Compared Commit"
					]
				}
			}
		},
		{
			"displayName": "Location",
			"name": "location",
			"type": "json",
			"default": "{\n  \"filePosition\": {},\n  \"relativeFileVersion\": {}\n}",
			"description": "The location of the comparison where you want to comment.",
			"routing": {
				"send": {
					"property": "location",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Post Comment For Compared Commit"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Content",
			"name": "content",
			"type": "string",
			"default": "",
			"description": "The content of the comment you want to make.",
			"routing": {
				"send": {
					"property": "content",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Post Comment For Compared Commit"
					]
				}
			}
		},
		{
			"displayName": "Client Request Token",
			"name": "clientRequestToken",
			"type": "string",
			"default": "",
			"description": "A unique, client-generated idempotency token that, when provided in a request, ensures the request cannot be repeated with a changed parameter. If a request is received with the same parameters and a token is included, the request returns information about the initial request that used that token.",
			"routing": {
				"send": {
					"property": "clientRequestToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Post Comment For Compared Commit"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Post Comment For Compared Commit"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=CodeCommit_20150413.PostCommentForPullRequest",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Post Comment For Pull Request"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "CodeCommit_20150413.PostCommentForPullRequest",
			"type": "options",
			"options": [
				{
					"name": "Code Commit 20150413 Post Comment For Pull Request",
					"value": "CodeCommit_20150413.PostCommentForPullRequest"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Post Comment For Pull Request"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Pull Request Id",
			"name": "pullRequestId",
			"type": "string",
			"default": "",
			"description": "The system-generated ID of the pull request. To get this ID, use <a>ListPullRequests</a>.",
			"routing": {
				"send": {
					"property": "pullRequestId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Post Comment For Pull Request"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Repository Name",
			"name": "repositoryName",
			"type": "string",
			"default": "",
			"description": "The name of the repository where you want to post a comment on a pull request.",
			"routing": {
				"send": {
					"property": "repositoryName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Post Comment For Pull Request"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Before Commit Id",
			"name": "beforeCommitId",
			"type": "string",
			"default": "",
			"description": "The full commit ID of the commit in the destination branch that was the tip of the branch at the time the pull request was created.",
			"routing": {
				"send": {
					"property": "beforeCommitId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Post Comment For Pull Request"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "After Commit Id",
			"name": "afterCommitId",
			"type": "string",
			"default": "",
			"description": "The full commit ID of the commit in the source branch that is the current tip of the branch for the pull request when you post the comment.",
			"routing": {
				"send": {
					"property": "afterCommitId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Post Comment For Pull Request"
					]
				}
			}
		},
		{
			"displayName": "Location",
			"name": "location",
			"type": "json",
			"default": "{\n  \"filePosition\": {},\n  \"relativeFileVersion\": {}\n}",
			"description": "The location of the change where you want to post your comment. If no location is provided, the comment is posted as a general comment on the pull request difference between the before commit ID and the after commit ID.",
			"routing": {
				"send": {
					"property": "location",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Post Comment For Pull Request"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Content",
			"name": "content",
			"type": "string",
			"default": "",
			"description": "The content of your comment on the change.",
			"routing": {
				"send": {
					"property": "content",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Post Comment For Pull Request"
					]
				}
			}
		},
		{
			"displayName": "Client Request Token",
			"name": "clientRequestToken",
			"type": "string",
			"default": "",
			"description": "A unique, client-generated idempotency token that, when provided in a request, ensures the request cannot be repeated with a changed parameter. If a request is received with the same parameters and a token is included, the request returns information about the initial request that used that token.",
			"routing": {
				"send": {
					"property": "clientRequestToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Post Comment For Pull Request"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Post Comment For Pull Request"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=CodeCommit_20150413.PostCommentReply",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Post Comment Reply"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "CodeCommit_20150413.PostCommentReply",
			"type": "options",
			"options": [
				{
					"name": "Code Commit 20150413 Post Comment Reply",
					"value": "CodeCommit_20150413.PostCommentReply"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Post Comment Reply"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "In Reply To",
			"name": "inReplyTo",
			"type": "string",
			"default": "",
			"description": "The system-generated ID of the comment to which you want to reply. To get this ID, use <a>GetCommentsForComparedCommit</a> or <a>GetCommentsForPullRequest</a>.",
			"routing": {
				"send": {
					"property": "inReplyTo",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Post Comment Reply"
					]
				}
			}
		},
		{
			"displayName": "Client Request Token",
			"name": "clientRequestToken",
			"type": "string",
			"default": "",
			"description": "A unique, client-generated idempotency token that, when provided in a request, ensures the request cannot be repeated with a changed parameter. If a request is received with the same parameters and a token is included, the request returns information about the initial request that used that token.",
			"routing": {
				"send": {
					"property": "clientRequestToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Post Comment Reply"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Content",
			"name": "content",
			"type": "string",
			"default": "",
			"description": "The contents of your reply to a comment.",
			"routing": {
				"send": {
					"property": "content",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Post Comment Reply"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Post Comment Reply"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=CodeCommit_20150413.PutCommentReaction",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Comment Reaction"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "CodeCommit_20150413.PutCommentReaction",
			"type": "options",
			"options": [
				{
					"name": "Code Commit 20150413 Put Comment Reaction",
					"value": "CodeCommit_20150413.PutCommentReaction"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Comment Reaction"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Comment Id",
			"name": "commentId",
			"type": "string",
			"default": "",
			"description": "The ID of the comment to which you want to add or update a reaction.",
			"routing": {
				"send": {
					"property": "commentId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Comment Reaction"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Reaction Value",
			"name": "reactionValue",
			"type": "string",
			"default": "",
			"description": "The emoji reaction you want to add or update. To remove a reaction, provide a value of blank or null. You can also provide the value of none. For information about emoji reaction values supported in AWS CodeCommit, see the <a href=\"https://docs.aws.amazon.com/codecommit/latest/userguide/how-to-commit-comment.html#emoji-reaction-table\">AWS CodeCommit User Guide</a>.",
			"routing": {
				"send": {
					"property": "reactionValue",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Comment Reaction"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Comment Reaction"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=CodeCommit_20150413.PutFile",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put File"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "CodeCommit_20150413.PutFile",
			"type": "options",
			"options": [
				{
					"name": "Code Commit 20150413 Put File",
					"value": "CodeCommit_20150413.PutFile"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put File"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Repository Name",
			"name": "repositoryName",
			"type": "string",
			"default": "",
			"description": "The name of the repository where you want to add or update the file.",
			"routing": {
				"send": {
					"property": "repositoryName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put File"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Branch Name",
			"name": "branchName",
			"type": "string",
			"default": "",
			"description": "The name of the branch where you want to add or update the file. If this is an empty repository, this branch is created.",
			"routing": {
				"send": {
					"property": "branchName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put File"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "File Content",
			"name": "fileContent",
			"type": "string",
			"default": "",
			"description": "The content of the file, in binary object format. ",
			"routing": {
				"send": {
					"property": "fileContent",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put File"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "File Path",
			"name": "filePath",
			"type": "string",
			"default": "",
			"description": "<p>The name of the file you want to add or update, including the relative path to the file in the repository.</p> <note> <p>If the path does not currently exist in the repository, the path is created as part of adding the file.</p> </note>",
			"routing": {
				"send": {
					"property": "filePath",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put File"
					]
				}
			}
		},
		{
			"displayName": "File Mode",
			"name": "fileMode",
			"type": "options",
			"default": "EXECUTABLE",
			"description": "The file mode permissions of the blob. Valid file mode permissions are listed here.",
			"options": [
				{
					"name": "EXECUTABLE",
					"value": "EXECUTABLE"
				},
				{
					"name": "NORMAL",
					"value": "NORMAL"
				},
				{
					"name": "SYMLINK",
					"value": "SYMLINK"
				}
			],
			"routing": {
				"send": {
					"property": "fileMode",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put File"
					]
				}
			}
		},
		{
			"displayName": "Parent Commit Id",
			"name": "parentCommitId",
			"type": "string",
			"default": "",
			"description": "<p>The full commit ID of the head commit in the branch where you want to add or update the file. If this is an empty repository, no commit ID is required. If this is not an empty repository, a commit ID is required. </p> <p>The commit ID must match the ID of the head commit at the time of the operation. Otherwise, an error occurs, and the file is not added or updated.</p>",
			"routing": {
				"send": {
					"property": "parentCommitId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put File"
					]
				}
			}
		},
		{
			"displayName": "Commit Message",
			"name": "commitMessage",
			"type": "string",
			"default": "",
			"description": "A message about why this file was added or updated. Although it is optional, a message makes the commit history for your repository more useful.",
			"routing": {
				"send": {
					"property": "commitMessage",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put File"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"description": "The name of the person adding or updating the file. Although it is optional, a name makes the commit history for your repository more useful.",
			"routing": {
				"send": {
					"property": "name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put File"
					]
				}
			}
		},
		{
			"displayName": "Email",
			"name": "email",
			"type": "string",
			"default": "",
			"description": "An email address for the person adding or updating the file.",
			"routing": {
				"send": {
					"property": "email",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put File"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put File"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=CodeCommit_20150413.PutRepositoryTriggers",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Repository Triggers"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "CodeCommit_20150413.PutRepositoryTriggers",
			"type": "options",
			"options": [
				{
					"name": "Code Commit 20150413 Put Repository Triggers",
					"value": "CodeCommit_20150413.PutRepositoryTriggers"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Repository Triggers"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Repository Name",
			"name": "repositoryName",
			"type": "string",
			"default": "",
			"description": "The name of the repository where you want to create or update the trigger.",
			"routing": {
				"send": {
					"property": "repositoryName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Repository Triggers"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Triggers",
			"name": "triggers",
			"type": "json",
			"default": "[\n  {\n    \"destinationArn\": {},\n    \"customData\": {},\n    \"branches\": {},\n    \"events\": {}\n  }\n]",
			"description": "The JSON block of configuration information for each trigger.",
			"routing": {
				"send": {
					"property": "triggers",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Repository Triggers"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Repository Triggers"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=CodeCommit_20150413.TagResource",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Tag Resource"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "CodeCommit_20150413.TagResource",
			"type": "options",
			"options": [
				{
					"name": "Code Commit 20150413 Tag Resource",
					"value": "CodeCommit_20150413.TagResource"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Tag Resource"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Resource Arn",
			"name": "resourceArn",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) of the resource to which you want to add or update tags.",
			"routing": {
				"send": {
					"property": "resourceArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Tag Resource"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Tags",
			"name": "tags",
			"type": "json",
			"default": "{}",
			"description": "The key-value pair to use when tagging this repository.",
			"routing": {
				"send": {
					"property": "tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Tag Resource"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Tag Resource"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=CodeCommit_20150413.TestRepositoryTriggers",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Test Repository Triggers"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "CodeCommit_20150413.TestRepositoryTriggers",
			"type": "options",
			"options": [
				{
					"name": "Code Commit 20150413 Test Repository Triggers",
					"value": "CodeCommit_20150413.TestRepositoryTriggers"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Test Repository Triggers"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Repository Name",
			"name": "repositoryName",
			"type": "string",
			"default": "",
			"description": "The name of the repository in which to test the triggers.",
			"routing": {
				"send": {
					"property": "repositoryName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Test Repository Triggers"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Triggers",
			"name": "triggers",
			"type": "json",
			"default": "[\n  {\n    \"destinationArn\": {},\n    \"customData\": {},\n    \"branches\": {},\n    \"events\": {}\n  }\n]",
			"description": "The list of triggers to test.",
			"routing": {
				"send": {
					"property": "triggers",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Test Repository Triggers"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Test Repository Triggers"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=CodeCommit_20150413.UntagResource",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Untag Resource"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "CodeCommit_20150413.UntagResource",
			"type": "options",
			"options": [
				{
					"name": "Code Commit 20150413 Untag Resource",
					"value": "CodeCommit_20150413.UntagResource"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Untag Resource"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Resource Arn",
			"name": "resourceArn",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) of the resource to which you want to remove tags.",
			"routing": {
				"send": {
					"property": "resourceArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Untag Resource"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Tag Keys",
			"name": "tagKeys",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "The tag key for each tag that you want to remove from the resource.",
			"routing": {
				"send": {
					"property": "tagKeys",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Untag Resource"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Untag Resource"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=CodeCommit_20150413.UpdateApprovalRuleTemplateContent",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Approval Rule Template Content"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "CodeCommit_20150413.UpdateApprovalRuleTemplateContent",
			"type": "options",
			"options": [
				{
					"name": "Code Commit 20150413 Update Approval Rule Template Content",
					"value": "CodeCommit_20150413.UpdateApprovalRuleTemplateContent"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Approval Rule Template Content"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Approval Rule Template Name",
			"name": "approvalRuleTemplateName",
			"type": "string",
			"default": "",
			"description": "The name of the approval rule template where you want to update the content of the rule. ",
			"routing": {
				"send": {
					"property": "approvalRuleTemplateName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Approval Rule Template Content"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "New Rule Content",
			"name": "newRuleContent",
			"type": "string",
			"default": "",
			"description": "The content that replaces the existing content of the rule. Content statements must be complete. You cannot provide only the changes.",
			"routing": {
				"send": {
					"property": "newRuleContent",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Approval Rule Template Content"
					]
				}
			}
		},
		{
			"displayName": "Existing Rule Content Sha 256",
			"name": "existingRuleContentSha256",
			"type": "string",
			"default": "",
			"description": "The SHA-256 hash signature for the content of the approval rule. You can retrieve this information by using <a>GetPullRequest</a>.",
			"routing": {
				"send": {
					"property": "existingRuleContentSha256",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Approval Rule Template Content"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Approval Rule Template Content"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=CodeCommit_20150413.UpdateApprovalRuleTemplateDescription",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Approval Rule Template Description"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "CodeCommit_20150413.UpdateApprovalRuleTemplateDescription",
			"type": "options",
			"options": [
				{
					"name": "Code Commit 20150413 Update Approval Rule Template Description",
					"value": "CodeCommit_20150413.UpdateApprovalRuleTemplateDescription"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Approval Rule Template Description"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Approval Rule Template Name",
			"name": "approvalRuleTemplateName",
			"type": "string",
			"default": "",
			"description": "The name of the template for which you want to update the description.",
			"routing": {
				"send": {
					"property": "approvalRuleTemplateName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Approval Rule Template Description"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Approval Rule Template Description",
			"name": "approvalRuleTemplateDescription",
			"type": "string",
			"default": "",
			"description": "The updated description of the approval rule template.",
			"routing": {
				"send": {
					"property": "approvalRuleTemplateDescription",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Approval Rule Template Description"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Approval Rule Template Description"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=CodeCommit_20150413.UpdateApprovalRuleTemplateName",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Approval Rule Template Name"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "CodeCommit_20150413.UpdateApprovalRuleTemplateName",
			"type": "options",
			"options": [
				{
					"name": "Code Commit 20150413 Update Approval Rule Template Name",
					"value": "CodeCommit_20150413.UpdateApprovalRuleTemplateName"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Approval Rule Template Name"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Old Approval Rule Template Name",
			"name": "oldApprovalRuleTemplateName",
			"type": "string",
			"default": "",
			"description": "The current name of the approval rule template.",
			"routing": {
				"send": {
					"property": "oldApprovalRuleTemplateName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Approval Rule Template Name"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "New Approval Rule Template Name",
			"name": "newApprovalRuleTemplateName",
			"type": "string",
			"default": "",
			"description": "The new name you want to apply to the approval rule template.",
			"routing": {
				"send": {
					"property": "newApprovalRuleTemplateName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Approval Rule Template Name"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Approval Rule Template Name"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=CodeCommit_20150413.UpdateComment",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Comment"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "CodeCommit_20150413.UpdateComment",
			"type": "options",
			"options": [
				{
					"name": "Code Commit 20150413 Update Comment",
					"value": "CodeCommit_20150413.UpdateComment"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Comment"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Comment Id",
			"name": "commentId",
			"type": "string",
			"default": "",
			"description": "The system-generated ID of the comment you want to update. To get this ID, use <a>GetCommentsForComparedCommit</a> or <a>GetCommentsForPullRequest</a>.",
			"routing": {
				"send": {
					"property": "commentId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Comment"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Content",
			"name": "content",
			"type": "string",
			"default": "",
			"description": "The updated content to replace the existing content of the comment.",
			"routing": {
				"send": {
					"property": "content",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Comment"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Comment"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=CodeCommit_20150413.UpdateDefaultBranch",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Default Branch"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "CodeCommit_20150413.UpdateDefaultBranch",
			"type": "options",
			"options": [
				{
					"name": "Code Commit 20150413 Update Default Branch",
					"value": "CodeCommit_20150413.UpdateDefaultBranch"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Default Branch"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Repository Name",
			"name": "repositoryName",
			"type": "string",
			"default": "",
			"description": "The name of the repository to set or change the default branch for.",
			"routing": {
				"send": {
					"property": "repositoryName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Default Branch"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Default Branch Name",
			"name": "defaultBranchName",
			"type": "string",
			"default": "",
			"description": "The name of the branch to set as the default.",
			"routing": {
				"send": {
					"property": "defaultBranchName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Default Branch"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Default Branch"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=CodeCommit_20150413.UpdatePullRequestApprovalRuleContent",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Pull Request Approval Rule Content"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "CodeCommit_20150413.UpdatePullRequestApprovalRuleContent",
			"type": "options",
			"options": [
				{
					"name": "Code Commit 20150413 Update Pull Request Approval Rule Content",
					"value": "CodeCommit_20150413.UpdatePullRequestApprovalRuleContent"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Pull Request Approval Rule Content"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Pull Request Id",
			"name": "pullRequestId",
			"type": "string",
			"default": "",
			"description": "The system-generated ID of the pull request.",
			"routing": {
				"send": {
					"property": "pullRequestId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Pull Request Approval Rule Content"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Approval Rule Name",
			"name": "approvalRuleName",
			"type": "string",
			"default": "",
			"description": "The name of the approval rule you want to update.",
			"routing": {
				"send": {
					"property": "approvalRuleName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Pull Request Approval Rule Content"
					]
				}
			}
		},
		{
			"displayName": "Existing Rule Content Sha 256",
			"name": "existingRuleContentSha256",
			"type": "string",
			"default": "",
			"description": "The SHA-256 hash signature for the content of the approval rule. You can retrieve this information by using <a>GetPullRequest</a>.",
			"routing": {
				"send": {
					"property": "existingRuleContentSha256",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Pull Request Approval Rule Content"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "New Rule Content",
			"name": "newRuleContent",
			"type": "string",
			"default": "",
			"description": "<p>The updated content for the approval rule.</p> <note> <p>When you update the content of the approval rule, you can specify approvers in an approval pool in one of two ways:</p> <ul> <li> <p> <b>CodeCommitApprovers</b>: This option only requires an AWS account and a resource. It can be used for both IAM users and federated access users whose name matches the provided resource name. This is a very powerful option that offers a great deal of flexibility. For example, if you specify the AWS account <i>123456789012</i> and <i>Mary_Major</i>, all of the following are counted as approvals coming from that user:</p> <ul> <li> <p>An IAM user in the account (arn:aws:iam::<i>123456789012</i>:user/<i>Mary_Major</i>)</p> </li> <li> <p>A federated user identified in IAM as Mary_Major (arn:aws:sts::<i>123456789012</i>:federated-user/<i>Mary_Major</i>)</p> </li> </ul> <p>This option does not recognize an active session of someone assuming the role of CodeCommitReview with a role session name of <i>Mary_Major</i> (arn:aws:sts::<i>123456789012</i>:assumed-role/CodeCommitReview/<i>Mary_Major</i>) unless you include a wildcard (*Mary_Major).</p> </li> <li> <p> <b>Fully qualified ARN</b>: This option allows you to specify the fully qualified Amazon Resource Name (ARN) of the IAM user or role. </p> </li> </ul> <p>For more information about IAM ARNs, wildcards, and formats, see <a href=\"https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_identifiers.html\">IAM Identifiers</a> in the <i>IAM User Guide</i>.</p> </note>",
			"routing": {
				"send": {
					"property": "newRuleContent",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Pull Request Approval Rule Content"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Pull Request Approval Rule Content"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=CodeCommit_20150413.UpdatePullRequestApprovalState",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Pull Request Approval State"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "CodeCommit_20150413.UpdatePullRequestApprovalState",
			"type": "options",
			"options": [
				{
					"name": "Code Commit 20150413 Update Pull Request Approval State",
					"value": "CodeCommit_20150413.UpdatePullRequestApprovalState"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Pull Request Approval State"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Pull Request Id",
			"name": "pullRequestId",
			"type": "string",
			"default": "",
			"description": "The system-generated ID of the pull request.",
			"routing": {
				"send": {
					"property": "pullRequestId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Pull Request Approval State"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Revision Id",
			"name": "revisionId",
			"type": "string",
			"default": "",
			"description": "The system-generated ID of the revision.",
			"routing": {
				"send": {
					"property": "revisionId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Pull Request Approval State"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Approval State",
			"name": "approvalState",
			"type": "options",
			"default": "APPROVE",
			"description": "The approval state to associate with the user on the pull request.",
			"options": [
				{
					"name": "APPROVE",
					"value": "APPROVE"
				},
				{
					"name": "REVOKE",
					"value": "REVOKE"
				}
			],
			"routing": {
				"send": {
					"property": "approvalState",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Pull Request Approval State"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Pull Request Approval State"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=CodeCommit_20150413.UpdatePullRequestDescription",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Pull Request Description"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "CodeCommit_20150413.UpdatePullRequestDescription",
			"type": "options",
			"options": [
				{
					"name": "Code Commit 20150413 Update Pull Request Description",
					"value": "CodeCommit_20150413.UpdatePullRequestDescription"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Pull Request Description"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Pull Request Id",
			"name": "pullRequestId",
			"type": "string",
			"default": "",
			"description": "The system-generated ID of the pull request. To get this ID, use <a>ListPullRequests</a>.",
			"routing": {
				"send": {
					"property": "pullRequestId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Pull Request Description"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Description",
			"name": "description",
			"type": "string",
			"default": "",
			"description": "The updated content of the description for the pull request. This content replaces the existing description.",
			"routing": {
				"send": {
					"property": "description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Pull Request Description"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Pull Request Description"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=CodeCommit_20150413.UpdatePullRequestStatus",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Pull Request Status"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "CodeCommit_20150413.UpdatePullRequestStatus",
			"type": "options",
			"options": [
				{
					"name": "Code Commit 20150413 Update Pull Request Status",
					"value": "CodeCommit_20150413.UpdatePullRequestStatus"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Pull Request Status"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Pull Request Id",
			"name": "pullRequestId",
			"type": "string",
			"default": "",
			"description": "The system-generated ID of the pull request. To get this ID, use <a>ListPullRequests</a>.",
			"routing": {
				"send": {
					"property": "pullRequestId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Pull Request Status"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Pull Request Status",
			"name": "pullRequestStatus",
			"type": "options",
			"default": "OPEN",
			"description": "The status of the pull request. The only valid operations are to update the status from <code>OPEN</code> to <code>OPEN</code>, <code>OPEN</code> to <code>CLOSED</code> or from <code>CLOSED</code> to <code>CLOSED</code>.",
			"options": [
				{
					"name": "OPEN",
					"value": "OPEN"
				},
				{
					"name": "CLOSED",
					"value": "CLOSED"
				}
			],
			"routing": {
				"send": {
					"property": "pullRequestStatus",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Pull Request Status"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Pull Request Status"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=CodeCommit_20150413.UpdatePullRequestTitle",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Pull Request Title"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "CodeCommit_20150413.UpdatePullRequestTitle",
			"type": "options",
			"options": [
				{
					"name": "Code Commit 20150413 Update Pull Request Title",
					"value": "CodeCommit_20150413.UpdatePullRequestTitle"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Pull Request Title"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Pull Request Id",
			"name": "pullRequestId",
			"type": "string",
			"default": "",
			"description": "The system-generated ID of the pull request. To get this ID, use <a>ListPullRequests</a>.",
			"routing": {
				"send": {
					"property": "pullRequestId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Pull Request Title"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Title",
			"name": "title",
			"type": "string",
			"default": "",
			"description": "The updated title of the pull request. This replaces the existing title.",
			"routing": {
				"send": {
					"property": "title",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Pull Request Title"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Pull Request Title"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=CodeCommit_20150413.UpdateRepositoryDescription",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Repository Description"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "CodeCommit_20150413.UpdateRepositoryDescription",
			"type": "options",
			"options": [
				{
					"name": "Code Commit 20150413 Update Repository Description",
					"value": "CodeCommit_20150413.UpdateRepositoryDescription"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Repository Description"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Repository Name",
			"name": "repositoryName",
			"type": "string",
			"default": "",
			"description": "The name of the repository to set or change the comment or description for.",
			"routing": {
				"send": {
					"property": "repositoryName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Repository Description"
					]
				}
			}
		},
		{
			"displayName": "Repository Description",
			"name": "repositoryDescription",
			"type": "string",
			"default": "",
			"description": "The new comment or description for the specified repository. Repository descriptions are limited to 1,000 characters.",
			"routing": {
				"send": {
					"property": "repositoryDescription",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Repository Description"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Repository Description"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=CodeCommit_20150413.UpdateRepositoryName",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Repository Name"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "CodeCommit_20150413.UpdateRepositoryName",
			"type": "options",
			"options": [
				{
					"name": "Code Commit 20150413 Update Repository Name",
					"value": "CodeCommit_20150413.UpdateRepositoryName"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Repository Name"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Old Name",
			"name": "oldName",
			"type": "string",
			"default": "",
			"description": "The current name of the repository.",
			"routing": {
				"send": {
					"property": "oldName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Repository Name"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "New Name",
			"name": "newName",
			"type": "string",
			"default": "",
			"description": "The new name for the repository.",
			"routing": {
				"send": {
					"property": "newName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Repository Name"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Repository Name"
					]
				}
			}
		},
];
