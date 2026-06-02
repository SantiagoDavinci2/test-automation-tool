package com.testautomation;

import com.testautomation.model.TestSuite;
import com.testautomation.repository.TestSuiteRepository;
import com.testautomation.service.TestSuiteService;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.List;
import java.util.NoSuchElementException;
import java.util.Optional;

import static org.assertj.core.api.Assertions.*;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
@DisplayName("TestSuiteService Tests")
class TestSuiteServiceTest {

    @Mock
    private TestSuiteRepository testSuiteRepository;

    @InjectMocks
    private TestSuiteService testSuiteService;

    private TestSuite suite;

    @BeforeEach
    void setUp() {
        suite = new TestSuite();
        suite.setId(1L);
        suite.setName("Login Tests");
        suite.setDescription("All login-related test cases");
        suite.setStatus(TestSuite.SuiteStatus.ACTIVE);
    }

    @Test
    @DisplayName("findAll() should return all test suites")
    void findAll_shouldReturnAllSuites() {
        when(testSuiteRepository.findAll()).thenReturn(List.of(suite));

        List<TestSuite> result = testSuiteService.findAll();

        assertThat(result).hasSize(1);
        assertThat(result.get(0).getName()).isEqualTo("Login Tests");
        verify(testSuiteRepository).findAll();
    }

    @Test
    @DisplayName("findById() should return suite when found")
    void findById_shouldReturnSuite_whenFound() {
        when(testSuiteRepository.findById(1L)).thenReturn(Optional.of(suite));

        TestSuite result = testSuiteService.findById(1L);

        assertThat(result).isNotNull();
        assertThat(result.getId()).isEqualTo(1L);
    }

    @Test
    @DisplayName("findById() should throw when not found")
    void findById_shouldThrow_whenNotFound() {
        when(testSuiteRepository.findById(99L)).thenReturn(Optional.empty());

        assertThatThrownBy(() -> testSuiteService.findById(99L))
                .isInstanceOf(NoSuchElementException.class)
                .hasMessageContaining("99");
    }

    @Test
    @DisplayName("create() should save and return new suite")
    void create_shouldSaveAndReturnSuite() {
        when(testSuiteRepository.save(suite)).thenReturn(suite);

        TestSuite result = testSuiteService.create(suite);

        assertThat(result.getName()).isEqualTo("Login Tests");
        verify(testSuiteRepository).save(suite);
    }

    @Test
    @DisplayName("delete() should throw when suite does not exist")
    void delete_shouldThrow_whenSuiteNotFound() {
        when(testSuiteRepository.existsById(99L)).thenReturn(false);

        assertThatThrownBy(() -> testSuiteService.delete(99L))
                .isInstanceOf(NoSuchElementException.class);
    }
}
