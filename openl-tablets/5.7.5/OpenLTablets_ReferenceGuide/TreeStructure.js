
// You can find instructions for this file here:
// http://www.treeview.net

// Decide if the names are links or just the icons
USETEXTLINKS = 1;  //replace 0 with 1 for hyperlinks

// Decide if the tree is to start all open or just showing the root folders
STARTALLOPEN = 0; //replace 0 with 1 to show the whole tree

ICONPATH = 'icons/'; //change if the gif's folder is a subfolder, for example: 'images/'
  foldersTree = gFld("OpenL Reference Guide", "");
aux1 = insFld(foldersTree, gFld("Preface", "__Preface.html#preface1"));
insDoc(aux1, gLnk("R", "Audience", "__Audience.html#audience2"));
insDoc(aux1, gLnk("R", "Related Information", "__RelatedInformation.html#related_information3"));
insDoc(aux1, gLnk("R", "Typographic Conventions", "__TypographicConventions.html#typographic_conventions4"));
aux1 = insFld(foldersTree, gFld("Chapter 1: Introducing OpenL Tablets", "__IntroducingOpenLTablets.html#chapter_1_introducing_openl_tablets5"));
insDoc(aux1, gLnk("R", "What Is OpenL Tablets?", "__WhatIsOpenLTablets.html#what_is_openl_tablets6"));
aux2 = insFld(aux1, gFld("Basic Concepts", "__BasicConcepts.html#basic_concepts7"));
insDoc(aux2, gLnk("R", "Rules", "__Rules.html#rules8"));
insDoc(aux2, gLnk("R", "Tables", "__Tables.html#tables9"));
insDoc(aux2, gLnk("R", "Projects", "__Projects.html#projects10"));
insDoc(aux2, gLnk("R", "Wrappers", "__Wrappers.html#wrappers11"));
insDoc(aux1, gLnk("R", "System Overview", "__SystemOverview.html#system_overview12"));
insDoc(aux1, gLnk("R", "Installing OpenL Tablets", "__InstallingOpenLTablets.html#installing_openl_tablets13"));
aux2 = insFld(aux1, gFld("Tutorials and Examples", "__TutorialsAndExamples.html#tutorials_and_examples14"));
insDoc(aux2, gLnk("R", "Tutorials", "__Tutorials.html#tutorials15"));
insDoc(aux2, gLnk("R", "Examples", "__Examples.html#examples16"));
aux1 = insFld(foldersTree, gFld("Chapter 2: Creating Tables for OpenL Tablets", "__CreatingTablesForOpenLTablets.html#chapter_2_creating_tables_for_openl_tablets17"));
insDoc(aux1, gLnk("R", "Table Recognition Algorithm", "__TableRecognitionAlgorithm.html#table_recognition_algorithm18"));
aux2 = insFld(aux1, gFld("Table Properties", "__TableProperties.html#table_properties19"));
insDoc(aux2, gLnk("R", "Table Versioning", "__TableVersioning.html#table_versioning24"));
aux2 = insFld(aux1, gFld("Table Types", "__TableTypes.html#table_types27"));
insDoc(aux2, gLnk("R", "Decision Table", "__DecisionTable.html#decision_table28"));
insDoc(aux2, gLnk("R", "Data Type Table", "__DataTypeTable.html#data_type_table54"));
insDoc(aux2, gLnk("R", "Data Table", "__DataTable.html#data_table62"));
insDoc(aux2, gLnk("R", "Test Table", "__TestTable.html#test_table67"));
insDoc(aux2, gLnk("R", "Run Method Table", "__RunMethodTable.html#run_method_table68"));
insDoc(aux2, gLnk("R", "Method Table", "__MethodTable.html#method_table69"));
insDoc(aux2, gLnk("R", "Configuration Table", "__ConfigurationTable.html#configuration_table70"));
insDoc(aux2, gLnk("R", "Properties Table", "__PropertiesTable.html#properties_table71"));
insDoc(aux2, gLnk("R", "Spreadsheet Table", "__SpreadsheetTable.html#spreadsheet_table73"));
insDoc(aux2, gLnk("R", "Column Match Table", "__ColumnMatchTable.html#column_match_table74"));
insDoc(aux2, gLnk("R", "TBasic Table", "__TBasicTable.html#tbasic_table78"));
aux1 = insFld(foldersTree, gFld("Chapter 3: OpenL Business Expression Language (BEX)", "__OpenLBusinessExpressionLanguageBEX.html#chapter_3_openl_business_expression_language_bex79"));
insDoc(aux1, gLnk("R", "Java Business Object Model as Basis for OpenL Business Vocabulary(OBV)", "__JavaBusinessObjectModelAsBasisForOpenLBusinessVocabulary.html#java_business_object_model_as_basis_for_openl_business_vocabulary_obv80"));
insDoc(aux1, gLnk("R", "New Keywords, how to avoid possible naming conflicts", "__NewKeywordsHowToAvoidPossibleNamingConflicts.html#new_keywords_how_to_avoid_possible_naming_conflicts81"));
insDoc(aux1, gLnk("R", "Simplifying Expressions with explanatory variables", "__SimplifyingExpressionsWithExplanatoryVariables.html#simplifying_expressions_with_explanatory_variables82"));
insDoc(aux1, gLnk("R", "Simplifying Expressions by Using \"Unique in Scope\" concept", "__SimplifyingExpressionsByUsingUniqueInScopeConcept.html#simplifying_expressions_by_using_unique_in_scope_concept83"));
insDoc(aux1, gLnk("R", "OpenL Vocabulary and OpenL BEX", "__OpenLVocabularyAndOpenLBEX.html#openl_vocabulary_and_openl_bex84"));
insDoc(aux1, gLnk("R", "Future developments, compatibility etc.", "__FutureDevelopmentsCompatibilityEtc.html#future_developments_compatibility_etc85"));
aux2 = insFld(aux1, gFld("OpenL Programming Language Framework", "__OpenLProgrammingLanguageFramework.html#openl_programming_language_framework86"));
insDoc(aux2, gLnk("R", "OpenL Grammars", "__OpenLGrammars.html#openl_grammars87"));
insDoc(aux2, gLnk("R", "Context, Variables and Types", "__ContextVariablesAndTypes.html#context_variables_and_types88"));
insDoc(aux2, gLnk("R", "OpenL Type System", "__OpenLTypeSystem.html#openl_type_system89"));
insDoc(aux2, gLnk("R", "OpenL Tablets as OpenL Type extension", "__OpenLTabletsAsOpenLTypeExtension.html#openl_tablets_as_openl_type_extension90"));
insDoc(aux2, gLnk("R", "Operators", "__Operators.html#operators91"));
insDoc(aux2, gLnk("R", "Binary Operators' Semantic Map", "__BinaryOperatorsSemanticMap.html#binary_operators_semantic_map92"));
insDoc(aux2, gLnk("R", "Unary Operators", "__UnaryOperators.html#unary_operators93"));
insDoc(aux2, gLnk("R", "Cast Operators", "__CastOperators.html#cast_operators94"));
insDoc(aux2, gLnk("R", "Strict equality and relation operators", "__StrictEqualityAndRelationOperators.html#strict_equality_and_relation_operators95"));
insDoc(aux2, gLnk("R", "The list of org.openl.j Operators", "__TheListOfOrgOpenlJOperators.html#the_list_of_org_openl_j_operators96"));
insDoc(aux2, gLnk("R", "The list of helper methods", "__TheListOfHelperMethods.html#the_list_of_helper_methods97"));
aux1 = insFld(foldersTree, gFld("Chapter 4: Working With Projects", "__WorkingWithProjects.html#chapter_4_working_with_projects98"));
insDoc(aux1, gLnk("R", "Project Structure", "__ProjectStructure.html#project_structure99"));
insDoc(aux1, gLnk("R", "Creating a Project", "__CreatingAProject.html#creating_a_project100"));
aux2 = insFld(aux1, gFld("Generating a Wrapper", "__GeneratingAWrapper.html#generating_a_wrapper101"));
insDoc(aux2, gLnk("R", "Generating a Dynamic Wrapper", "__GeneratingADynamicWrapper.html#generating_a_dynamic_wrapper102"));
insDoc(aux2, gLnk("R", "Using a Dynamic Wrapper in the Run-time Context", "__UsingADynamicWrapperInTheRunTimeContext.html#using_a_dynamic_wrapper_in_the_run_time_context103"));
insDoc(aux2, gLnk("R", "Generating a Static Wrapper", "__GeneratingAStaticWrapper.html#generating_a_static_wrapper104"));
insDoc(aux2, gLnk("R", "Example of Using a Static and Dynamic Wrapper", "__ExampleOfUsingAStaticAndDynamicWrapper.html#example_of_using_a_static_and_dynamic_wrapper107"));
aux2 = insFld(aux1, gFld("Rules Runtime Context", "__RulesRuntimeContext.html#rules_runtime_context108"));
insDoc(aux2, gLnk("R", "Description", "__Description.html#description109"));
insDoc(aux2, gLnk("R", "Using Rules Runtime Context in java code", "__UsingRulesRuntimeContextInJavaCode.html#using_rules_runtime_context_in_java_code110"));
aux2 = insFld(aux1, gFld("Validation for Tables", "__ValidationForTables.html#validation_for_tables113"));
insDoc(aux2, gLnk("R", "Description", "__Descriptio1.html#description114"));
insDoc(aux2, gLnk("R", "Validators", "__Validators.html#validators115"));
aux2 = insFld(aux1, gFld("Module dependencies", "__ModuleDependencies.html#module_dependencies117"));
insDoc(aux2, gLnk("R", "Description", "__Descriptio2.html#description118"));
insDoc(aux2, gLnk("R", "Glossary", "__Glossary.html#glossary119"));
insDoc(aux2, gLnk("R", "Functionality description", "__FunctionalityDescription.html#functionality_description120"));
insDoc(aux2, gLnk("R", "Components behavior", "__ComponentsBehavior.html#components_behavior121"));
aux1 = insFld(foldersTree, gFld("Appendix A: BEX Language Overview", "__BEXLanguageOverview.html#appendix_a_bex_language_overview122"));
insDoc(aux1, gLnk("R", "Introduction to BEX", "__IntroductionToBEX.html#introduction_to_bex123"));
insDoc(aux1, gLnk("R", "Keywords", "__Keywords.html#keywords124"));
aux2 = insFld(aux1, gFld("Simplifying Expressions", "__SimplifyingExpressions.html#simplifying_expressions125"));
insDoc(aux2, gLnk("R", "Notation of Explanatory Variables", "__NotationOfExplanatoryVariables.html#notation_of_explanatory_variables126"));
insDoc(aux2, gLnk("R", "Uniqueness of Scope", "__UniquenessOfScope.html#uniqueness_of_scope127"));
aux1 = insFld(foldersTree, gFld("Index", "__Index.html#index128"));
