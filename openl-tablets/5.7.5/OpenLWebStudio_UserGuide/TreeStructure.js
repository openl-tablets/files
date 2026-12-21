
// You can find instructions for this file here:
// http://www.treeview.net

// Decide if the names are links or just the icons
USETEXTLINKS = 1;  //replace 0 with 1 for hyperlinks

// Decide if the tree is to start all open or just showing the root folders
STARTALLOPEN = 0; //replace 0 with 1 to show the whole tree

ICONPATH = 'icons/'; //change if the gif's folder is a subfolder, for example: 'images/'
  foldersTree = gFld("OpenL WebStudio User Guide", "");
aux1 = insFld(foldersTree, gFld("Preface", "__Preface.html#preface1"));
insDoc(aux1, gLnk("R", "Audience", "__Audience.html#audience2"));
insDoc(aux1, gLnk("R", "Related Information", "__RelatedInformation.html#related_information3"));
insDoc(aux1, gLnk("R", "Typographic Conventions", "__TypographicConventions.html#typographic_conventions4"));
aux1 = insFld(foldersTree, gFld("Chapter 1: Introducing OpenL Web Studio", "__IntroducingOpenLWebStudio.html#chapter_1_introducing_openl_web_studio5"));
insDoc(aux1, gLnk("R", "What Is OpenL Web Studio?", "__WhatIsOpenLWebStudio.html#what_is_openl_web_studio6"));
insDoc(aux1, gLnk("R", "Working with Projects in OpenL Web Studio", "__WorkingWithProjectsInOpenLWebStudio.html#working_with_projects_in_openl_web_studio7"));
insDoc(aux1, gLnk("R", "OpenL Web Studio Components", "__OpenLWebStudioComponents.html#openl_web_studio_components8"));
insDoc(aux1, gLnk("R", "Security Overview", "__SecurityOverview.html#security_overview9"));
aux2 = insFld(aux1, gFld("User Perspectives", "__UserPerspectives.html#user_perspectives10"));
insDoc(aux2, gLnk("R", "Business User's Perspective", "__BusinessUserSPerspective.html#business_user_s_perspective11"));
insDoc(aux2, gLnk("R", "Developer's Perspective", "__DeveloperSPerspective.html#developer_s_perspective12"));
aux1 = insFld(foldersTree, gFld("Chapter 2: Getting Started", "__GettingStarted.html#chapter_2_getting_started13"));
insDoc(aux1, gLnk("R", "Logging In to OpenL Web Studio", "__LoggingInToOpenLWebStudio.html#logging_in_to_openl_web_studio14"));
aux2 = insFld(aux1, gFld("Understanding the User Interface", "__UnderstandingTheUserInterface.html#understanding_the_user_interface15"));
insDoc(aux2, gLnk("R", "Rule Editor", "__RuleEditor.html#rule_editor16"));
insDoc(aux2, gLnk("R", "Repository Editor", "__RepositoryEditor.html#repository_editor19"));
aux1 = insFld(foldersTree, gFld("Chapter 3: Using Rule Editor", "__UsingRuleEditor.html#chapter_3_using_rule_editor20"));
insDoc(aux1, gLnk("R", "Opening a Module", "__OpeningAModule.html#opening_a_module21"));
aux2 = insFld(aux1, gFld("Managing Projects", "__ManagingProjects.html#managing_projects22"));
insDoc(aux2, gLnk("R", "Checking Out and Checking In a Project", "__CheckingOutAndCheckingInAProject.html#checking_out_and_checking_in_a_project23"));
insDoc(aux2, gLnk("R", "Uploading Projects to Design Time Repository", "__UploadingProjectsToDesignTimeRepository.html#uploading_projects_to_design_time_repository24"));
insDoc(aux2, gLnk("R", "Reverting Project Changes", "__RevertingProjectChanges.html#reverting_project_changes25"));
insDoc(aux1, gLnk("R", "Viewing Tables", "__ViewingTables.html#viewing_tables26"));
insDoc(aux1, gLnk("R", "Modifying Tables", "__ModifyingTables.html#modifying_tables27"));
aux2 = insFld(aux1, gFld("Performing a Search", "__PerformingASearch.html#performing_a_search28"));
insDoc(aux2, gLnk("R", "Simple Search", "__SimpleSearch.html#simple_search29"));
insDoc(aux2, gLnk("R", "Business Search", "__BusinessSearch.html#business_search30"));
insDoc(aux2, gLnk("R", "Advanced Search", "__AdvancedSearch.html#advanced_search31"));
insDoc(aux2, gLnk("R", "Index Search", "__IndexSearch.html#index_search32"));
aux2 = insFld(aux1, gFld("Creating New Table", "__CreatingNewTable.html#creating_new_table33"));
insDoc(aux2, gLnk("R", "Datatype table wizard", "__DatatypeTableWizard.html#datatype_table_wizard34"));
insDoc(aux1, gLnk("R", "2) Input Business Name and Category", "__2InputBusinessNameAndCategory.html#2_input_business_name_and_category35"));
aux1 = insFld(foldersTree, gFld("Chapter 4: Editing and Testing Functionality", "__EditingAndTestingFunctionality.html#chapter_4_editing_and_testing_functionality36"));
insDoc(aux1, gLnk("R", "Editing Tables", "__EditingTables.html#editing_tables37"));
aux2 = insFld(aux1, gFld("Unit Tests", "__UnitTests.html#unit_tests43"));
insDoc(aux2, gLnk("R", "Navigation", "__Navigation.html#navigation44"));
insDoc(aux2, gLnk("R", "Run Tests", "__RunTests.html#run_tests45"));
insDoc(aux2, gLnk("R", "Creating New Test", "__CreatingNewTest.html#creating_new_test46"));
insDoc(aux1, gLnk("R", "Tracing", "__Tracing.html#tracing47"));
insDoc(aux1, gLnk("R", "Benchmarking", "__Benchmarking.html#benchmarking48"));
aux1 = insFld(foldersTree, gFld("Chapter 5: Using Repository Editor", "__UsingRepositoryEditor.html#chapter_5_using_repository_editor49"));
insDoc(aux1, gLnk("R", "Browsing Design Time Repository", "__BrowsingDesignTimeRepository.html#browsing_design_time_repository50"));
insDoc(aux1, gLnk("R", "Filtering the Project Tree", "__FilteringTheProjectTree.html#filtering_the_project_tree51"));
insDoc(aux1, gLnk("R", "Uploading a Project", "__UploadingAProject.html#uploading_a_project52"));
insDoc(aux1, gLnk("R", "Creating a Project", "__CreatingAProject.html#creating_a_project53"));
insDoc(aux1, gLnk("R", "Opening a Project", "__OpeningAProject.html#opening_a_project54"));
insDoc(aux1, gLnk("R", "Closing a Project", "__ClosingAProject.html#closing_a_project55"));
insDoc(aux1, gLnk("R", "Checking Out a Project", "__CheckingOutAProject.html#checking_out_a_project56"));
insDoc(aux1, gLnk("R", "Checking In a Project", "__CheckingInAProject.html#checking_in_a_project57"));
insDoc(aux1, gLnk("R", "Defining Project Dependencies", "__DefiningProjectDependencies.html#defining_project_dependencies58"));
aux2 = insFld(aux1, gFld("Modifying a Project", "__ModifyingAProject.html#modifying_a_project59"));
insDoc(aux2, gLnk("R", "Modifying Project Properties", "__ModifyingProjectProperties.html#modifying_project_properties60"));
insDoc(aux2, gLnk("R", "Modifying Project Contents", "__ModifyingProjectContents.html#modifying_project_contents61"));
insDoc(aux1, gLnk("R", "Copying a Project", "__CopyingAProject.html#copying_a_project65"));
aux2 = insFld(aux1, gFld("Removing a Project", "__RemovingAProject.html#removing_a_project66"));
insDoc(aux2, gLnk("R", "Deleting a Project", "__DeletingAProject.html#deleting_a_project67"));
insDoc(aux2, gLnk("R", "Erasing a Project", "__ErasingAProject.html#erasing_a_project68"));
aux2 = insFld(aux1, gFld("Deploying Projects", "__DeployingProjects.html#deploying_projects69"));
insDoc(aux2, gLnk("R", "Creating a Deployment Project", "__CreatingADeploymentProject.html#creating_a_deployment_project70"));
insDoc(aux2, gLnk("R", "Defining Deployment Project Descriptors", "__DefiningDeploymentProjectDescriptors.html#defining_deployment_project_descriptors71"));
insDoc(aux2, gLnk("R", "Deploying a Deployment Project", "__DeployingADeploymentProject.html#deploying_a_deployment_project72"));
insDoc(aux2, gLnk("R", "Opening Deployed Projects", "__OpeningDeployedProjects.html#opening_deployed_projects73"));
insDoc(aux2, gLnk("R", "Redeploying Projects", "__RedeployingProjects.html#redeploying_projects74"));
insDoc(aux1, gLnk("R", "Comparing Project Versions", "__ComparingProjectVersions.html#comparing_project_versions75"));
aux1 = insFld(foldersTree, gFld("Index", "__Index.html#index76"));
